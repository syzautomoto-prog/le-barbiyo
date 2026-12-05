#!/bin/bash
# Double-cliquer pour ouvrir le site dans le navigateur (Mac). Fermer la fenêtre Terminal pour arrêter.
cd "$(dirname "$0")/out" || exit 1
( sleep 1; open "http://localhost:8080" ) &
python3 -m http.server 8080
