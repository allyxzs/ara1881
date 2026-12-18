.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1881 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1881 demo

grafico:
	./bin/ara1881 grafico assets/grafico.svg

serve:
	./bin/ara1881 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1881 grafico /tmp/ara1881-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1881-grafico-check.svg
	./bin/ara1881 demo > /dev/null
	./bin/ara1881 plan exemplo/routes.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
