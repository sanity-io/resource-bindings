import {resources as discoveryResources, type ResourceDiscovery} from '@sanity/blueprints/discovery'

/**
 * The interface through which users can lookup identifiers using a blueprint resource name.
 * @deprecated Use `ResourceDiscovery` from `@sanity/blueprints/discovery` instead.
 */
export type ResourceReference = ResourceDiscovery

/**
 * The shape of a resource binding baked into the module graph.
 */
interface ResourceBinding {
  id: string
  name: string
  type: string
}

declare global {
  /**
   * Set as a side effect by the statically-imported, deploy-time-baked bindings
   * module, which runs before any app code. `@sanity/blueprints/discovery` reads it.
   */
  var __SANITY_RESOURCE_BINDINGS__: ResourceBinding[] | undefined
}

/**
 * Looks up a resource identifier based on its name in a blueprint.
 *
 * ```
 * resources.project('my-project') // returns the project ID
 * ```
 * @deprecated Use `resources` from `@sanity/blueprints/discovery` instead. It works the same way.
 */
const resources: ResourceReference = discoveryResources

export default resources
