// effects/loader.js
(function () {
    const g = (window.VisualEffects = window.VisualEffects || {});
    g.registry = g.registry || {};
    g.presets  = g.presets  || {};
    g._meta    = g._meta    || {};   // weight & other metadata per effect
    g._active  = g._active  || new Map(); // element → effect name (for remove)

    /**
     * Register an effect.
     * @param {string} name
     * @param {Function} init  – function(element, options)
     * @param {Object}  [meta] – optional metadata, e.g. { weight: 'heavy' }
     */
    g.register = function (name, init, meta) {
      this.registry[name] = init;
      if (meta) this._meta[name] = meta;
      console.debug('[VE] registered:', name, meta ? '(' + (meta.weight || 'standard') + ')' : '');
    };

    /**
     * Auto-inject a CSS <link> for an effect if not already present.
     */
    g._ensureCSS = function (name) {
      var href = 'effects/' + name + '.css';
      if (document.querySelector('link[href="' + href + '"]')) return;
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
    };

    /**
     * Programmatically apply an effect to an element.
     * @param {HTMLElement} element
     * @param {string}      name    – registered effect name
     * @param {Object}      [options]
     */
    g.apply = function (element, name, options) {
      var init = this.registry[name];
      if (!init) {
        console.error('[VE] effect not registered:', name);
        return;
      }
      this._ensureCSS(name);
      element.setAttribute('data-effect', name);
      try {
        init(element, options || {});
        this._active.set(element, name);
      } catch (e) {
        console.error('[VE] apply failed for', name, e);
      }
    };

    /**
     * Remove an effect from an element – cleans up DOM additions & intervals.
     * @param {HTMLElement} element
     */
    g.remove = function (element) {
      var name = this._active.get(element) || element.dataset.effect;
      if (!name) return;

      // Remove layer containers (anything with class starting ve-)
      element.querySelectorAll('[class^="ve-"]').forEach(function (el) { el.remove(); });

      // Clear any intervals/observers stored on the element
      ['_veSmokeTendrilsInterval', '_vePulseRingInterval', '_veColorRainInterval', '_veMatrixInterval']
        .forEach(function (key) {
          if (element[key]) { clearInterval(element[key]); delete element[key]; }
        });
      ['_veMatrixResizeObserver', '_veLightningRO', '_veFieldRO']
        .forEach(function (key) {
          if (element[key]) { element[key].disconnect(); delete element[key]; }
        });
      ['_veLightningStop', '_veFieldStop']
        .forEach(function (key) {
          if (element[key]) { element[key](); delete element[key]; }
        });

      element.removeAttribute('data-effect');
      this._active.delete(element);
    };

    /**
     * List all registered effect names.
     * @returns {string[]}
     */
    g.list = function () {
      return Object.keys(this.registry);
    };

    /**
     * Get metadata for an effect.
     * @param {string} name
     * @returns {Object|undefined}
     */
    g.meta = function (name) {
      return this._meta[name] || { weight: 'standard' };
    };

    /**
     * Scan the DOM and initialise all data-effect / data-effect-preset elements.
     */
    g.initAll = function () {
      const els = document.querySelectorAll('[data-effect],[data-effect-preset]');
      console.debug('[VE] initAll: found', els.length, 'elements');

      els.forEach((el) => {
        let effect = el.dataset.effect || null;
        let options = {};

        if (el.dataset.effectPreset) {
          const p = this.presets[el.dataset.effectPreset];
          if (p) {
            effect = p.effect;
            options = { ...p.options };
          } else {
            console.warn('[VE] preset not found:', el.dataset.effectPreset);
          }
        }

        if (effect) {
          el.setAttribute('data-effect', effect);
        }

        // Inline overrides
        for (const [k, v] of Object.entries(el.dataset)) {
          if (k === 'effect' || k === 'effectPreset') continue;
          options[k] = v;
        }

        const init = this.registry[effect];
        if (!init) return console.error('[VE] effect not registered:', effect);
        try {
          init(el, options);
          this._active.set(el, effect);
        } catch (e) {
          console.error('[VE] init failed for', effect, e);
        }
      });
    };

    document.addEventListener('DOMContentLoaded', () => g.initAll());
})();
