import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { ApiError } from '../api/errors.js'

describe('ApiError', () => {
  it('stores message and status', () => {
    const err = new ApiError('Not found', 404)
    assert.equal(err.message, 'Not found')
    assert.equal(err.status, 404)
  })
})
