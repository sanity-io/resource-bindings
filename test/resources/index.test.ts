import assert from 'node:assert/strict'
import {afterEach, describe, it} from 'node:test'

import {resources as discoveryResources} from '@sanity/blueprints/discovery'

import {resources} from '../../src/index.ts'

const BINDINGS = [
  {id: 'project-2:cors-1', name: 'localhost', type: 'sanity.project.cors'},
  {id: 'project-2:dataset-1', name: 'production', type: 'sanity.project.dataset'},
  {id: 'project-1', name: 'my-project', type: 'sanity.project'},
  {id: 'role-1', name: 'editor', type: 'sanity.access.role'},
  {id: 'studio-1', name: 'my-studio', type: 'sanity.studio'},
  // Deliberately reuses the `my-project` name under a different type, so the
  // tests can prove lookups are scoped by type and not by name alone.
  {id: 'project-2:dataset-2', name: 'my-project', type: 'sanity.project.dataset'},
]

afterEach(() => {
  globalThis.__SANITY_RESOURCE_BINDINGS__ = undefined
})

describe('resources', () => {
  it('is the `resources` from `@sanity/blueprints/discovery`', () => {
    assert.strictEqual(resources, discoveryResources)
  })

  it('resolves ids from the module-graph bindings for every resource type', () => {
    globalThis.__SANITY_RESOURCE_BINDINGS__ = BINDINGS

    assert.strictEqual(resources.cors('localhost'), 'cors-1')
    assert.strictEqual(resources.dataset('production'), 'dataset-1')
    assert.strictEqual(resources.project('my-project'), 'project-1')
    assert.strictEqual(resources.role('editor'), 'role-1')
    assert.strictEqual(resources.studio('my-studio'), 'studio-1')
  })

  it('scopes lookups by resource type when a name is used more than once', () => {
    globalThis.__SANITY_RESOURCE_BINDINGS__ = BINDINGS

    assert.strictEqual(resources.project('my-project'), 'project-1')
    assert.strictEqual(resources.dataset('my-project'), 'dataset-2')
    assert.throws(() => resources.dataset('localhost'), /Can't find dataset "localhost"/)
  })

  it('throws when the binding is missing', () => {
    globalThis.__SANITY_RESOURCE_BINDINGS__ = BINDINGS

    assert.throws(() => resources.project('nope'), /Can't find project "nope"/)
  })

  it('throws when the global is unset or not an array', () => {
    assert.throws(() => resources.project('my-project'), /no resource discovery data/)

    Reflect.set(globalThis, '__SANITY_RESOURCE_BINDINGS__', '{not an array')
    assert.throws(() => resources.project('my-project'), /no resource discovery data/)
  })
})
