#!/bin/sh
# Installation de l'application de bureau NRBCOR (Linux, macOS, Windows via Git Bash).
#
#   curl -fsSL https://nrbcor.swinux.ch/install.sh | sh
#
# Télécharge le binaire de la dernière release GitHub adapté au système :
#   - Debian / Ubuntu : paquet .deb installé avec apt (demande le mot de passe sudo)
#   - autres Linux    : AppImage dans ~/.local/bin/nrbcor + raccourci dans le menu
#   - macOS           : NRBCOR.app copiée dans /Applications (ou ~/Applications)
#   - Windows         : installeur .exe lancé en mode silencieux (Git Bash / MSYS)
#
# Variable facultative : NRBCOR_VERSION=1.2.2 pour une version précise.
# Code source : https://github.com/nouhailler/NRBCOR

set -eu

REPO="nouhailler/NRBCOR"
GITHUB="https://github.com/$REPO"

info() { printf '\033[1;32m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m/!\\\033[0m %s\n' "$*" >&2; }
fail() { printf '\033[1;31mErreur :\033[0m %s\n' "$*" >&2; exit 1; }

need() { command -v "$1" >/dev/null 2>&1 || fail "la commande « $1 » est requise."; }

# Exécute une commande avec les droits administrateur si nécessaire.
as_root() {
  if [ "$(id -u)" -eq 0 ]; then
    "$@"
  elif command -v sudo >/dev/null 2>&1; then
    sudo "$@"
  else
    fail "droits administrateur requis : relancez en root ou installez sudo."
  fi
}

latest_version() {
  # La page /releases/latest redirige vers /releases/tag/vX.Y.Z (pas d'API, pas de quota).
  url=$(curl -fsSLI -o /dev/null -w '%{url_effective}' "$GITHUB/releases/latest") \
    || fail "impossible de joindre GitHub. Vérifiez la connexion Internet."
  tag=${url##*/}
  case "$tag" in
    v[0-9]*) printf '%s\n' "${tag#v}" ;;
    *) fail "aucune release trouvée sur $GITHUB/releases" ;;
  esac
}

download() {
  info "Téléchargement de ${1##*/}…"
  curl -fL --progress-bar -o "$2" "$1" || fail "échec du téléchargement : $1"
}

install_linux() {
  case "$(uname -m)" in
    x86_64 | amd64) ;;
    *) fail "seuls les processeurs x86_64 sont pris en charge sous Linux (détecté : $(uname -m)). Utilisez la PWA : https://nrbcor.swinux.ch" ;;
  esac

  if command -v apt-get >/dev/null 2>&1 && command -v dpkg >/dev/null 2>&1; then
    deb="$TMP/NRBCOR-$VERSION-linux-amd64.deb"
    download "$BASE/NRBCOR-$VERSION-linux-amd64.deb" "$deb"
    chmod 644 "$deb"
    info "Installation du paquet .deb (mot de passe administrateur demandé si besoin)…"
    as_root apt-get install -y "$deb"
    info "NRBCOR $VERSION est installée : cherchez « NRBCOR » dans le menu des applications."
    return
  fi

  # Autres distributions : AppImage dans le dossier de l'utilisateur, sans droits root.
  bin_dir="$HOME/.local/bin"
  app_dir="$HOME/.local/share/applications"
  icon_dir="$HOME/.local/share/icons/hicolor/scalable/apps"
  mkdir -p "$bin_dir" "$app_dir" "$icon_dir"
  download "$BASE/NRBCOR-$VERSION-linux-x86_64.AppImage" "$TMP/nrbcor.AppImage"
  install -m 755 "$TMP/nrbcor.AppImage" "$bin_dir/nrbcor"
  curl -fsSL -o "$icon_dir/nrbcor.svg" "https://nrbcor.swinux.ch/icon.svg" 2>/dev/null || true
  cat > "$app_dir/nrbcor.desktop" <<EOF
[Desktop Entry]
Type=Application
Name=NRBCOR
Comment=Préparation citoyenne aux risques NRBC, 100 % hors-ligne
Exec=$bin_dir/nrbcor
Icon=nrbcor
Categories=Education;
Terminal=false
EOF
  info "NRBCOR $VERSION est installée dans $bin_dir/nrbcor (raccourci « NRBCOR » dans le menu)."
  case ":$PATH:" in
    *":$bin_dir:"*) ;;
    *) warn "$bin_dir n'est pas dans le PATH : lancez l'application depuis le menu ou avec $bin_dir/nrbcor." ;;
  esac
  warn "Si l'AppImage ne démarre pas, installez FUSE 2 (paquet « fuse2 » ou « libfuse2 »)."
}

install_macos() {
  need hdiutil
  dmg="$TMP/NRBCOR-$VERSION-macos-universal.dmg"
  download "$BASE/NRBCOR-$VERSION-macos-universal.dmg" "$dmg"
  mnt="$TMP/mnt"
  mkdir -p "$mnt"
  hdiutil attach -nobrowse -quiet -mountpoint "$mnt" "$dmg" || fail "impossible d'ouvrir le .dmg."
  dest="/Applications"
  [ -w "$dest" ] || { dest="$HOME/Applications"; mkdir -p "$dest"; }
  rm -rf "$dest/NRBCOR.app"
  cp -R "$mnt/NRBCOR.app" "$dest/" || { hdiutil detach -quiet "$mnt"; fail "copie impossible vers $dest."; }
  hdiutil detach -quiet "$mnt" || true
  # Binaire non signé par un certificat Apple : on retire la quarantaine pour éviter le blocage Gatekeeper.
  xattr -dr com.apple.quarantine "$dest/NRBCOR.app" 2>/dev/null || true
  info "NRBCOR $VERSION est installée dans $dest/NRBCOR.app."
}

install_windows() {
  exe="$TMP/NRBCOR-$VERSION-windows-setup-x64.exe"
  download "$BASE/NRBCOR-$VERSION-windows-setup-x64.exe" "$exe"
  info "Installation silencieuse (pour l'utilisateur courant, sans droits administrateur)…"
  "$exe" /S
  info "NRBCOR $VERSION est installée : cherchez « NRBCOR » dans le menu Démarrer."
}

main() {
  need curl
  TMP=$(mktemp -d 2>/dev/null || mktemp -d -t nrbcor)
  trap 'rm -rf "$TMP"' EXIT INT TERM

  VERSION=${NRBCOR_VERSION:-$(latest_version)}
  VERSION=${VERSION#v}
  BASE="$GITHUB/releases/download/v$VERSION"
  info "NRBCOR — application de bureau, version $VERSION"

  case "$(uname -s)" in
    Linux) install_linux ;;
    Darwin) install_macos ;;
    MINGW* | MSYS* | CYGWIN*) install_windows ;;
    *) fail "système non pris en charge : $(uname -s). Téléchargements : $GITHUB/releases/latest" ;;
  esac
}

# Tout le script est lu avant d'être exécuté : un téléchargement interrompu n'exécute rien.
main "$@"
