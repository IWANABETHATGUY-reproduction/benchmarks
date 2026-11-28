# Usage:
#   make bench [BENCH=three]   run every tool on one benchmark
#   make bench-all             run every tool on every benchmark
#   make generate              (re)generate the synthetic benchmarks
BENCH ?= three
export BENCH

BENCHES := three react-tsx many-modules barrel code-splitting
ENTRIES = $(shell node -p "require('./benches/$(BENCH)/bench.json').entries.map(e => 'benches/$(BENCH)/' + e).join(' ')")
OUT := dist/$(BENCH)

.PHONY: bench bench-all generate bench-parcel3 bench-esbuild bench-rolldown bench-rspack clean

bench: bench-parcel3 bench-esbuild bench-rolldown bench-rspack

bench-all:
	@for b in $(BENCHES); do echo "=== $$b ==="; $(MAKE) --no-print-directory bench BENCH=$$b || exit 1; done

generate:
	node scripts/generate.mjs

bench-parcel3:
	rm -rf $(OUT)/parcel3
	time ./node_modules/.bin/parcel build $(ENTRIES) --dist-dir $(OUT)/parcel3
	du -h $(OUT)/parcel3/*.js

bench-parcel3-local:
	rm -rf $(OUT)/parcel3
	time ~/dev/parcel/target/debug/parcel build $(ENTRIES) --dist-dir $(OUT)/parcel3
	du -h $(OUT)/parcel3/*.js

bench-esbuild:
	rm -rf $(OUT)/esbuild
	time ./node_modules/.bin/esbuild $(ENTRIES) --bundle --minify --sourcemap --platform=browser \
		--format=esm --splitting --jsx=automatic --outdir=$(OUT)/esbuild
	du -h $(OUT)/esbuild/*.js

bench-rolldown:
	time ./node_modules/.bin/rolldown -c rolldown.config.mjs
	du -h $(OUT)/rolldown/*.js

bench-rspack:
	time ./node_modules/.bin/rspack build -c rspack.config.mjs
	du -h $(OUT)/rspack/*.js

clean:
	rm -rf dist
