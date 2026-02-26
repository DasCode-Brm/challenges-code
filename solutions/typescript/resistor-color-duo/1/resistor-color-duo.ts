export function decodedValue(colorArray: any) {
  return +((COLOR.indexOf(colorArray[0])).toString() + (COLOR.indexOf(colorArray[1])).toString() )
}

export const COLOR = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white']