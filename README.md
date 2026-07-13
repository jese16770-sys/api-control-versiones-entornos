# Catalogo MVC

Proyecto ejemplo MVC (Node + Express + EJS) para un catálogo simple.

Instrucciones rápidas:

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar en desarrollo:

```bash
npm run dev
# o
npm start
```

3. Git (inicializar, crear rama `custom` y subir al repositorio):

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/artumax3/api-control-versiones-entornos.git
git checkout -b custom
git push -u origin custom
```

4. Docker (construir imagen y ejecutar contenedor):

```bash
docker build -t catalogo-mvc:latest .
docker run -p 3000:3000 --name catalogo-mvc -d catalogo-mvc:latest
```
