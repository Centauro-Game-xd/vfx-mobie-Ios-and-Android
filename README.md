# VFX Mobile

Mod visual independiente y ligero para Mindustry. Añade un pulso con anillos y fragmentos de energía decorativos cuando se destruyen unidades o edificios, con opciones para activar cada efecto desde los ajustes del juego.

Este proyecto nuevo está inspirado en la idea visual de [VFX+](https://github.com/ARCYDE0078/vfx_plus), creado por **ARCYDE0078**. Se reconoce al autor original, pero este repositorio no contiene código, shaders ni recursos copiados de ese mod y no es una versión oficial.

## Compatibilidad

El mod está escrito únicamente con scripts JavaScript de Mindustry: no incluye clases Java ni shaders propios. Esto permite usar el cargador de scripts del juego en Android e iOS, donde los mods basados en clases Java no son compatibles con iOS. Es un efecto de cliente y no altera reglas, unidades ni edificios del servidor.

Requiere Mindustry build 158 o posterior. El objetivo es que funcione en ambas plataformas; no se ha probado en dispositivos físicos.

## Instalación

En Mindustry, abre **Mods → Import Mod → Import From GitHub** y busca:

```text
Centauro-Game-xd/vfx-mobie-Ios-and-Android
```

También puedes comprimir `mod.hjson` y la carpeta `scripts/` en un `.zip` e importarlo desde el juego.
Desde una copia del repositorio también puedes ejecutar `./package-mod.sh` para generar `dist/vfx-plus-mobile.zip`, listo para importar.

## Ajustes

En **Settings → VFX Mobile** puedes activar o desactivar por separado los efectos de destrucción de unidades y edificios. La opción **Detailed effects** aumenta de cuatro a ocho los fragmentos dibujados por pulso; está desactivada de forma predeterminada para reducir el trabajo gráfico en móviles. Los efectos son breves, se dibujan solo mientras están visibles y no crean entidades de juego.

## Development

El mod no requiere un paso de compilación. Su punto de entrada es `scripts/main.js`, cargado por Mindustry junto a `mod.hjson`.

## Atribución y licencia

La implementación y los archivos de este repositorio son nuevos y se publican bajo MIT (ver `LICENSE`). Crédito por la inspiración visual: **ARCYDE0078**, autor de [VFX+](https://github.com/ARCYDE0078/vfx_plus). Los nombres y el trabajo original pertenecen a sus respectivos autores.

---

# VFX Mobile (English)

An independent, lightweight visual mod for Mindustry. It adds a decorative pulse of energy rings and fragments when units or buildings are destroyed, with separate toggles in the in-game settings.

This new project is inspired by the visual idea of [VFX+](https://github.com/ARCYDE0078/vfx_plus), created by **ARCYDE0078**. The original author is credited; this repository contains no copied code, shaders, or assets and is not an official release.

It uses Mindustry JavaScript scripts only, with no Java classes or custom shaders, so it targets the game's script loader on both Android and iOS. Java-class mods are not supported on iOS. Requires Mindustry build 158 or newer. It is intended for both platforms but has not been tested on physical devices. **Detailed effects** doubles the fragments drawn by each pulse and is off by default to keep mobile rendering lighter.

Import `Centauro-Game-xd/vfx-mobie-Ios-and-Android` from **Mods → Import Mod → Import From GitHub**, or zip `mod.hjson` and `scripts/` and import that archive. The visual effects are client-side and do not change gameplay rules or server state.
