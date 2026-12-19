/**
 * Information returned by a fu calculation rule before fu values are resolved.
 *
 * @typedef {Object} FuRuleInfo
 * @property {string} key - Key to identify why the fu are added
 * @property {number} [fuValue] - Optional explicit value for custom rules; otherwise loaded from fu-values.json
 * @property {number} quantity - Number of time those fu need to be added
 * @memberof FuCalculation
 */

/**
 * Information returned by the calculator about why and how much fu were added.
 *
 * @typedef {Object} FuInfo
 * @property {string} key - Key to identify why the fu are added
 * @property {number} fuValue - Amount of fu added
 * @property {number} quantity - Number of time those fu were added
 * @memberof FuCalculation
 */
