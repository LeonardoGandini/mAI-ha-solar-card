# How it works

[Back to the main page](../README.md)

- **Clear-sky maximum:** estimated from the sun's elevation with the Haurwitz model. It is an average clear sky, so a very clean or hazy day can differ by several percent.
- **Horizon:** runs from one solar midnight to the next, with solar noon in the middle. The path is higher in summer and lower in winter, but not to exact scale, so that it stays readable. East is on the left.
- **Moon:** height, phase and rise times come from a short formula, good to about 0.3° and 3 minutes.
- **Sky state:** measured / possible. Above 85% is clear, above 60% light cloud, above 35% cloudy, below that heavy overcast. With the sun under 5°, or under 40 W/m² possible, the card says "Low sun" because the comparison is not reliable.
- **Reads low on a clear day?** Something is probably shading the sensor.
- **Light zones:** dark, twilight from 10 lx, dull daylight from 500, bright daylight from 10,000, direct sun from 50,000. `segments` and `sky` give each zone the same width. `bar` and `rays` use a plain logarithmic scale.
- **UV levels:** the WHO bands, 0 to 2 low, 3 to 5 moderate, 6 to 7 high, 8 to 10 very high, 11 and up extreme. The messages are general guidance, not medical advice.
