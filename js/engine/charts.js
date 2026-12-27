// Made by research/build-charts.js. Change the guides there, not here.

/** pants -> shirt -> [0 avoid .. 1 works, how many guides] */
export const SHIRT_PANTS = {
  navy: {white: [1,31], lightblue: [0.96,24], pink: [1,12], lavender: [1,3], lightgrey: [1,11], cream: [1,11], navy: [0.06,8], black: [0.46,22], maroon: [0.71,4], beige: [1,4], olive: [0.77,5], yellow: [0.83,6], rust: [0.93,2], brown: [1,4], darkgreen: [0.65,2], plum: [0,4], blue: [0,1], grey: [1,5], camel: [1,4], orange: [0.15,2], teal: [1,2], brightgreen: [0,1], turquoise: [0,1], hotpink: [0,1], mustard: [0.77,3], green: [1,1], sage: [1,1], mint: [1,1], red: [0.5,2], denimlight: [1,1], denimdark: [0,1], purple: [0,1]},
  black: {white: [0.97,28], lightgrey: [1,13], lightblue: [0.97,13], pink: [0.92,5], lavender: [0.67,3], maroon: [0.98,12], navy: [0.46,19], brown: [0.46,12], rust: [0.4,3], olive: [0.98,9], black: [0.97,12], cream: [0.98,10], yellow: [0.54,3], darkgreen: [1,4], red: [1,6], charcoal: [1,5], grey: [1,13], mustard: [0.5,2], camel: [1,4], orange: [0.5,2], brightgreen: [0,1], teal: [1,1], blue: [1,4], plum: [1,1], denim: [1,3], purple: [1,1]},
  charcoal: {white: [1,11], lightblue: [1,15], pink: [1,5], lavender: [1,1], maroon: [0.88,7], black: [0.79,8], charcoal: [0,2], navy: [0.64,6], lightgrey: [0.97,4], cream: [0.98,9], olive: [0.95,3], yellow: [0.85,1], rust: [0.8,2], orange: [1,1], darkgreen: [1,3], brown: [0.67,3], camel: [1,2], tan: [1,1], beige: [1,1], denim: [1,2], plum: [1,1], teal: [1,1]},
  lightgrey: {white: [0.98,10], lightblue: [0.97,6], navy: [1,12], black: [1,11], maroon: [1,7], pink: [0.98,8], lightgrey: [0.04,5], lavender: [1,7], cream: [0.6,1], olive: [0.97,4], yellow: [0.97,4], rust: [0.93,2], beige: [1,1], darkgreen: [1,4], red: [1,1], mint: [1,1], lightgreen: [1,1], plum: [1,1], camel: [0.82,4], brown: [1,2], tan: [1,2], charcoal: [1,1], purple: [1,1]},
  beige: {white: [1,25], lightblue: [1,19], navy: [1,27], pink: [0.97,5], olive: [1,17], black: [0.99,17], maroon: [1,11], beige: [0.13,13], cream: [0.46,11], darkgreen: [1,7], brown: [1,8], rust: [0.93,2], yellow: [0.27,6], lightgrey: [0.8,2], lavender: [1,1], orange: [0,2], brightgreen: [0,2], red: [0.5,2], blue: [0,1], teal: [0.67,3], mustard: [0,2], denim: [1,8], mint: [1,1], lightgreen: [1,1], plum: [1,2], denimlight: [1,2], charcoal: [1,1], grey: [1,1], green: [1,1], tan: [0,1]},
  cream: {navy: [1,8], lightblue: [1,2], olive: [1,3], brown: [1,7], maroon: [1,3], black: [1,3], white: [0.75,4], darkgreen: [1,6], rust: [1,1], orange: [1,1], mint: [1,1], plum: [1,1], red: [1,1]},
  white: {navy: [1,11], lightblue: [0.98,7], pink: [0.97,5], black: [0.98,7], olive: [1,6], maroon: [0.93,2], cream: [0.7,7], brown: [1,2], white: [0.69,12], lightgrey: [0.93,2], yellow: [0.97,4], rust: [1,1], lavender: [1,2], red: [1,1], mint: [1,3], lightgreen: [1,1], teal: [1,2], brightgreen: [1,1], blue: [1,1], mustard: [1,1], beige: [1,1], denimlight: [1,1], denim: [1,1]},
  brown: {white: [0.98,8], cream: [1,9], lightblue: [0.98,10], pink: [0.65,4], olive: [0.97,4], black: [0.17,7], brown: [0,2], darkgreen: [1,1], red: [0.3,1], beige: [1,3], maroon: [0.32,5], navy: [0.86,3], lightgrey: [0.8,2], yellow: [0.85,1], rust: [0.2,1], brightgreen: [0,1], sage: [1,1], purple: [0,1]},
  olive: {white: [0.99,23], cream: [1,15], black: [0.99,13], lightblue: [0.98,9], pink: [0.92,5], beige: [1,5], olive: [0.1,5], rust: [0.93,2], navy: [0.99,13], red: [0.46,7], lightgrey: [0.95,3], yellow: [0.86,3], maroon: [0.86,3], brown: [0.75,4], grey: [1,5], purple: [0.5,2], plum: [0,1], green: [0,1], darkgreen: [0,1], denim: [0.9,7], denimlight: [1,1], orange: [0.3,1], camel: [1,1]},
  denim: {white: [1,9], black: [0.98,9], olive: [0.97,6], rust: [1,3], maroon: [0.95,3], denim: [0,2], lightblue: [0.86,3], navy: [0.86,10], lightgrey: [0.95,3], cream: [0.97,5], pink: [0.97,4], yellow: [1,2], brown: [1,5], red: [1,1], lavender: [1,1], grey: [1,8], blue: [0.46,5], plum: [1,1], mustard: [1,1], beige: [1,2], brightgreen: [0.3,1], charcoal: [1,1], camel: [1,1]},
  grey: {navy: [1,11], white: [1,8], beige: [0,2], black: [1,7], lavender: [1,2], lightblue: [1,5], maroon: [1,8], charcoal: [1,1], darkgreen: [1,3], grey: [0,6], orange: [0,1], teal: [1,2], blue: [0.67,3], pink: [1,3], brown: [0.67,3], olive: [1,2], cream: [1,1], tan: [1,2], camel: [1,1], denim: [1,2]},
  denimlight: {white: [0.84,9], navy: [1,11], charcoal: [1,4], pink: [0.57,4], black: [1,11], lightblue: [0.06,5], cream: [0.43,3], beige: [0.67,3], darkgreen: [1,5], maroon: [1,7], grey: [1,4], olive: [1,5], mint: [0.15,2], lavender: [0.3,1], denimlight: [0,1], rust: [1,2], mustard: [1,1], lightgrey: [0,1], red: [1,1], purple: [1,1], tan: [1,1], brown: [1,1]},
  darkgreen: {white: [1,2], lightblue: [1,1], red: [0.33,3], purple: [0,1], black: [0,1], cream: [1,1], beige: [1,1], grey: [1,1], navy: [1,1], pink: [1,1]},
  green: {orange: [0,2], red: [0,5], yellow: [0,1], white: [1,2]},
  red: {orange: [0,1], yellow: [0,1], hotpink: [0,1], green: [0,1]},
  tan: {blue: [0,1]},
  denimdark: {white: [1,10], lightgrey: [1,3], grey: [1,6], lightblue: [1,9], maroon: [1,5], camel: [1,1], orange: [0,1], brightgreen: [0.15,2], navy: [0.46,8], red: [0.75,4], purple: [0,1], black: [0.91,8], olive: [0.82,4], pink: [1,5], teal: [1,1], cream: [1,2], green: [1,2], beige: [1,1], mustard: [1,1], rust: [1,3], brown: [0.65,2], yellow: [1,1], denimlight: [1,1]},
  maroon: {grey: [1,1], cream: [1,1], navy: [1,1], pink: [1,1], green: [0,1], brightgreen: [0,1], orange: [0,1]},
  camel: {navy: [1,1], white: [1,1], black: [1,1], cream: [1,3], brown: [1,2], pink: [1,1]},
  lightblue: {pink: [1,2], orange: [0,1], white: [1,1], green: [0,1]},
  brightgreen: {red: [0,1]},
  orange: {yellow: [0,1], red: [0,1], green: [0,1]},
  purple: {red: [0,1], yellow: [0,1], orange: [0,1]},
  mustard: {turquoise: [0,1]},
  yellow: {navy: [1,1], grey: [1,1], red: [1,1]},
  blue: {yellow: [1,1], black: [0,1]},
};

/** open jacket -> pants -> 0..1 */
export const JACKET_PANTS = {
  black: {black: 0.92, charcoal: 0.95, grey: 1, lightgrey: 1, navy: 0.62, denimdark: 0.96, denim: 1, denimlight: 1, beige: 0.96, cream: 0.95, white: 1, brown: 0.55, olive: 0.92},
  charcoal: {black: 0.92, charcoal: 0.28, grey: 0.88, lightgrey: 0.95, navy: 0.78, denimdark: 0.9, denim: 0.95, denimlight: 0.95, beige: 0.9, cream: 0.9, white: 0.95, brown: 0.7, olive: 0.9},
  grey: {black: 0.95, charcoal: 0.88, grey: 0.28, lightgrey: 0.8, navy: 0.95, denimdark: 0.95, denim: 0.95, denimlight: 0.85, beige: 0.82, cream: 0.86, white: 0.9, brown: 0.76, olive: 0.9},
  lightgrey: {black: 0.95, charcoal: 0.92, grey: 0.8, lightgrey: 0.28, navy: 0.96, denimdark: 0.95, denim: 0.94, denimlight: 0.82, beige: 0.76, cream: 0.8, white: 0.82, brown: 0.8, olive: 0.9},
  navy: {black: 0.62, charcoal: 0.86, grey: 1, lightgrey: 1, navy: 0.28, denimdark: 0.8, denim: 0.95, denimlight: 1, beige: 1, cream: 1, white: 1, brown: 0.86, olive: 0.9},
  olive: {black: 0.96, charcoal: 0.86, grey: 0.92, lightgrey: 0.95, navy: 0.86, denimdark: 0.96, denim: 1, denimlight: 0.95, beige: 0.95, cream: 0.95, white: 0.95, brown: 0.7, olive: 0.25},
  brown: {black: 0.66, charcoal: 0.86, grey: 0.88, lightgrey: 0.88, navy: 0.9, denimdark: 1, denim: 0.95, denimlight: 0.7, beige: 0.9, cream: 0.96, white: 0.9, brown: 0.28, olive: 0.95},
  tan: {black: 0.9, charcoal: 0.88, grey: 0.86, lightgrey: 0.8, navy: 0.98, denimdark: 1, denim: 0.98, denimlight: 0.7, beige: 0.62, cream: 0.8, white: 0.9, brown: 0.6, olive: 0.86},
  camel: {black: 0.92, charcoal: 0.92, grey: 0.9, lightgrey: 0.84, navy: 1, denimdark: 1, denim: 0.98, denimlight: 0.92, beige: 0.55, cream: 0.82, white: 0.92, brown: 0.7, olive: 0.86},
  beige: {black: 0.92, charcoal: 0.92, grey: 0.88, lightgrey: 0.78, navy: 1, denimdark: 1, denim: 0.98, denimlight: 0.9, beige: 0.25, cream: 0.74, white: 0.9, brown: 0.86, olive: 0.88},
  cream: {black: 0.92, charcoal: 0.92, grey: 0.88, lightgrey: 0.78, navy: 0.96, denimdark: 0.96, denim: 0.92, denimlight: 0.82, beige: 0.78, cream: 0.28, white: 0.6, brown: 0.9, olive: 0.92},
  white: {black: 0.9, charcoal: 0.9, grey: 0.88, lightgrey: 0.78, navy: 0.95, denimdark: 0.95, denim: 0.92, denimlight: 0.84, beige: 0.8, cream: 0.5, white: 0.45, brown: 0.88, olive: 0.88},
  denimdark: {black: 0.92, charcoal: 0.9, grey: 0.95, lightgrey: 0.95, navy: 0.62, denimdark: 0.32, denim: 0.78, denimlight: 0.92, beige: 0.96, cream: 0.95, white: 0.95, brown: 0.86, olive: 0.92},
  denim: {black: 0.96, charcoal: 0.95, grey: 0.95, lightgrey: 0.9, navy: 0.82, denimdark: 0.85, denim: 0.32, denimlight: 0.8, beige: 1, cream: 0.95, white: 0.96, brown: 0.86, olive: 0.95},
  denimlight: {black: 0.96, charcoal: 0.95, grey: 0.9, lightgrey: 0.82, navy: 0.95, denimdark: 0.96, denim: 0.72, denimlight: 0.32, beige: 0.9, cream: 0.85, white: 0.92, brown: 0.86, olive: 0.9},
  maroon: {black: 0.95, charcoal: 0.9, grey: 0.95, lightgrey: 0.95, navy: 0.86, denimdark: 0.95, denim: 0.95, denimlight: 0.92, beige: 0.95, cream: 0.95, white: 0.95, brown: 0.5, olive: 0.55},
  darkgreen: {black: 0.95, charcoal: 0.85, grey: 0.9, lightgrey: 0.92, navy: 0.72, denimdark: 0.9, denim: 0.95, denimlight: 0.95, beige: 1, cream: 1, white: 0.96, brown: 0.82, olive: 0.28},
  sage: {black: 0.9, charcoal: 0.9, grey: 0.8, lightgrey: 0.82, navy: 0.9, denimdark: 0.95, denim: 0.92, denimlight: 0.86, beige: 0.95, cream: 0.88, white: 0.92, brown: 0.8, olive: 0.5},
  mustard: {black: 0.7, charcoal: 0.85, grey: 0.85, lightgrey: 0.8, navy: 0.95, denimdark: 0.95, denim: 0.92, denimlight: 0.85, beige: 0.6, cream: 0.8, white: 0.88, brown: 0.65, olive: 0.7},
};

/** shoes -> pants -> 0..1 */
export const SHOES_PANTS = {
  white: {black: 0.98, charcoal: 0.92, grey: 0.96, lightgrey: 0.95, navy: 0.96, denimdark: 1, denim: 1, denimlight: 1, beige: 1, cream: 0.95, white: 0.88, brown: 0.92, olive: 0.97},
  cream: {black: 0.92, charcoal: 0.9, grey: 0.92, lightgrey: 0.88, navy: 0.94, denimdark: 0.96, denim: 0.96, denimlight: 0.95, beige: 0.88, cream: 0.64, white: 0.84, brown: 0.95, olive: 0.95},
  black: {black: 1, charcoal: 1, grey: 0.95, lightgrey: 0.86, navy: 0.88, denimdark: 0.97, denim: 0.92, denimlight: 0.74, beige: 0.78, cream: 0.7, white: 0.72, brown: 0.56, olive: 0.82},
  charcoal: {black: 0.9, charcoal: 0.85, grey: 0.8, lightgrey: 0.8, navy: 0.84, denimdark: 0.9, denim: 0.88, denimlight: 0.86, beige: 0.7, cream: 0.7, white: 0.78, brown: 0.55, olive: 0.7},
  grey: {black: 0.92, charcoal: 0.8, grey: 0.45, lightgrey: 0.6, navy: 0.95, denimdark: 0.92, denim: 0.95, denimlight: 0.96, beige: 0.86, cream: 0.82, white: 0.86, brown: 0.75, olive: 0.86},
  lightgrey: {black: 0.88, charcoal: 0.86, grey: 0.6, lightgrey: 0.45, navy: 0.92, denimdark: 0.92, denim: 0.94, denimlight: 0.94, beige: 0.88, cream: 0.84, white: 0.84, brown: 0.8, olive: 0.86},
  brown: {black: 0.62, charcoal: 0.95, grey: 0.95, lightgrey: 0.95, navy: 1, denimdark: 1, denim: 1, denimlight: 0.92, beige: 1, cream: 0.95, white: 0.86, brown: 0.84, olive: 1},
  tan: {black: 0.5, charcoal: 0.45, grey: 0.62, lightgrey: 0.85, navy: 1, denimdark: 0.8, denim: 1, denimlight: 0.96, beige: 0.95, cream: 0.95, white: 0.95, brown: 0.8, olive: 0.95},
  camel: {black: 0.5, charcoal: 0.45, grey: 0.62, lightgrey: 0.85, navy: 1, denimdark: 0.8, denim: 1, denimlight: 0.96, beige: 0.9, cream: 0.92, white: 0.94, brown: 0.8, olive: 0.94},
  beige: {black: 0.68, charcoal: 0.66, grey: 0.48, lightgrey: 0.4, navy: 0.45, denimdark: 0.82, denim: 0.88, denimlight: 0.88, beige: 0.42, cream: 0.56, white: 0.86, brown: 0.86, olive: 0.88},
  navy: {black: 0.4, charcoal: 0.6, grey: 0.8, lightgrey: 0.88, navy: 0.4, denimdark: 0.74, denim: 0.86, denimlight: 0.95, beige: 0.92, cream: 0.92, white: 0.96, brown: 0.7, olive: 0.76},
  maroon: {black: 0.9, charcoal: 0.88, grey: 0.9, lightgrey: 0.92, navy: 0.94, denimdark: 0.95, denim: 0.95, denimlight: 0.9, beige: 0.9, cream: 0.92, white: 0.92, brown: 0.72, olive: 0.84},
};

/** loafers and dress shoes -> pants -> 0..1, where they differ */
export const DRESS_SHOES_PANTS = {
  black: {black: 1, charcoal: 1, grey: 0.98, lightgrey: 0.92, navy: 0.95, denimdark: 0.95, denim: 0.85, denimlight: 0.25, beige: 0.16, cream: 0.16, white: 0.35, brown: 0.3, olive: 0.2},
  brown: {black: 0.18, charcoal: 0.92, grey: 0.95, lightgrey: 0.95, navy: 1, denimdark: 1, denim: 1, denimlight: 0.92, beige: 1, cream: 0.95, white: 0.88, brown: 0.8, olive: 1},
  tan: {black: 0.12, charcoal: 0.18, grey: 0.3, lightgrey: 0.7, navy: 1, denimdark: 0.8, denim: 1, denimlight: 0.96, beige: 0.95, cream: 0.95, white: 0.95, brown: 0.75, olive: 0.95},
  camel: {black: 0.12, charcoal: 0.18, grey: 0.3, lightgrey: 0.7, navy: 1, denimdark: 0.8, denim: 1, denimlight: 0.96, beige: 0.9, cream: 0.92, white: 0.94, brown: 0.75, olive: 0.94},
};
