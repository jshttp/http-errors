
var assert = require('assert')
var fs = require('fs')
var path = require('path')

var createError = require('..')

describe('index.d.ts', function () {
  it('should name every constructor that exists at run time', function () {
    var types = fs.readFileSync(path.join(__dirname, '..', 'index.d.ts'), 'utf8')
    var declared = []
    var pattern = /Record<"(\w+)" \| "(\d+)"/g
    var match

    while ((match = pattern.exec(types))) {
      declared.push(match[1], match[2])
    }

    var actual = Object.keys(createError).filter(function (key) {
      return key !== 'HttpError' && key !== 'isHttpError'
    })

    assert.deepEqual(declared.sort(), actual.sort())
  })
})
