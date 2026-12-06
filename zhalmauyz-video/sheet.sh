#!/bin/sh
# make contact sheet of t0..tN (3 columns)
D=/tmp/claude-0/s/572168442473/scratchpad; n=$(ls $D/t[0-9]*.jpg | wc -l); args=""; f=""; i=0
for k in $(seq 0 $((n-1))); do args="$args -i $D/t$k.jpg"; f="$f[$k:v]scale=640:360[s$k];"; done
L=""; for k in $(seq 0 $((n-1))); do c=$((k%3)); r=$((k/3)); L="$L$((c*640))_$((r*360))|"; done
ins=""; for k in $(seq 0 $((n-1))); do ins="$ins[s$k]"; done
if [ $n -eq 1 ]; then cp $D/t0.jpg $D/sheet.jpg; else
ffmpeg -loglevel error -y $args -filter_complex "$f${ins}xstack=inputs=$n:layout=${L%|}:fill=black" $D/sheet.jpg; fi
