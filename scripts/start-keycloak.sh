#!/bin/bash
if [ -z "$KEYCLOAK_HOME" ]; then
  echo "Please set KEYCLOAK_HOME to your Keycloak ZIP folder."
  exit 1
fi
if [ ! -f "$KEYCLOAK_HOME/bin/kc.sh" ]; then
  echo "Could not find bin/kc.sh in $KEYCLOAK_HOME."
  exit 1
fi
PORT=${1:-8081}
echo "Starting Keycloak on port $PORT..."
"$KEYCLOAK_HOME/bin/kc.sh" start-dev --http-port $PORT
echo "Keycloak admin: http://localhost:$PORT (admin/admin)"
