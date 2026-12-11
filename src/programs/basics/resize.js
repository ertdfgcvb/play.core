/**
@author ertdfgcvb
@title  Resize
@desc   Data sized to the grid, reset when the window is resized
*/

// v1 had no resize event: a program compared the size in pre(), every frame
//
// export function pre({ cols, rows }) {
// 	if (data.length != cols * rows) {
// 		data.length = cols * rows
// 		data.fill(0)
// 	}
// }
//
// v2 calls resize() on the first frame and whenever cols or rows change,
// before the events and pre()

let resizeCount = 0

export function resize(context) {
	// Adjust buffers, data or other state to the new size
	resizeCount++
}

export function main(coord) {
	const pattern = '▜'.padEnd(15, '▟')
	return pattern[coord.index % pattern.length]
}

import { panel } from '@ertdfgcvb/play/window.js'

export function post(context) {
	const text = context.cols + '×' + context.rows + '\nresized: ' + (resizeCount - 1)
	panel(context, text, 2, 1, { title : 'resize' })
}
