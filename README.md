# p5.js Sketches

A collection of animated sketches made with [p5.js](https://p5js.org/). Open the project page to choose and run a sketch in your browser.

## Run the sketches

1. Open a terminal in this project folder.
2. Start a local web server:

   ```powershell
   python -m http.server 8081
   ```

3. Open [http://localhost:8081](http://localhost:8081) in your browser.
4. Choose a sketch from the menu at the top of the page.

Keep the terminal open while using the page. Press `Ctrl+C` in the terminal to stop the server. If port `8081` is already in use, start the server on another port (for example, `8082`) and visit that same port in your browser.

The project includes a local copy of p5.js in `libraries/`, so no package installation is needed.

## Included sketches

| Sketch | Description |
| --- | --- |
| `Dense Point-Cloud Style.js` | An animated, dense point-cloud pattern. |
| `Flower_Petal Pattern.js` | A rotating arrangement of animated petals. |
| `Simple Oscillating Circle(basic sin_cos).js` | A circle moving with sine and cosine motion. |
| `Animated Parametric Cloud_Swirling Point Cloud.js` | A swirling point-cloud animation. |
| `sketch.js` | A simple animated parametric pattern. |

## Add a sketch

Place the new `.js` file in the project folder, then add its filename and menu label to the `sketches` list in `index.html`. The sketch should use p5.js global mode, with `setup()` and `draw()` functions.
