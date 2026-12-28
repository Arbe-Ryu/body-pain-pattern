#!/bin/bash
# usage: gb.sh "PMCID|kw1;kw2" ...   (MAXP/W env)
for spec in "$@"; do
  id="${spec%%|*}"; kws="${spec#*|}"
  IFS=';' read -ra K <<< "$kws"
  echo "=== $id"
  MAXP=${MAXP:-4} W=${W:-330} python3 tools/pmc.py "$id" "${K[@]}" | sed 's/^LICENSE: \[(.\([A-Za-z]*\)., .\(http[^ ,]*\).*$/LIC \1 \2/' 
done
