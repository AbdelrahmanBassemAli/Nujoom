cd /tmp/ad
for L in en ar; do
 LANGV=$L bash batch.sh s02 s04 s05 s06 s08
 LANGV=$L bash batch.sh s09 s10 s13 s15
done
echo CHAINDONE
