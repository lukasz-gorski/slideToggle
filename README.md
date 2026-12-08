# **slideToggle()**

> Small script for VanillaJS slideToggle.

# **USAGE**

Install package by npm

```npm
npm i @roghz/slidetoggle
```

Install package by yarn

```yarn
yarn add @roghz/slidetoggle
```

### Usage Example

```javascript
import { slideToggle } from '@roghz/slidetoggle';
//import { slideUp, slideDown, slideToggle } from '@roghz/slidetoggle';

const accordionsBlock = document.querySelectorAll('.accordions');
accordionsBlock.forEach(item => {
    const question = item.querySelectorAll('.accordions__item--heading');
    question.forEach(el => {
        el.addEventListener('click', () => {
            el.classList.toggle('active');
            slideToggle(el.nextElementSibling, 500, 'flex');
        });
    });
});

//slideToggle(el.nextElementSibling, 500) or slideToggle(el.nextElementSibling, 500, 'displayMode');

```

### API

```javascript
slideUp(target, duration = 500, options);
slideDown(target, duration = 500, displayMode = 'block', options);
slideToggle(target, duration = 500, displayMode = 'block', options);
```

- `target`: the element to slide.
- `duration`: milliseconds.
- `displayMode`: the `display` value an element hidden with `display: none` gets when it opens.
- `options.reducedMotion`: `'respect'` makes the slide instant for a visitor who asked their system
  for reduced motion. The default, `'ignore'`, always animates, as 1.0.x did.

Each call returns a Promise. It resolves `true` when the slide has finished, and `false` when
another slide on the same element took over first.

```javascript
await slideDown(panel, 300, 'flex', { reducedMotion: 'respect' });
panel.querySelector('input').focus();
```

### New in 1.1.0

Code written for 1.0.x runs unchanged: the same three exports, arguments and defaults.

- `slideDown` gives the element its own padding and margin back. 1.0.x left them at zero.
- A second call while the element is still sliding takes over from where it is. A quick double
  click used to leave the panel hidden.
- Each call returns a Promise, and takes the optional `options` argument.
- TypeScript types are included.

### With swup

The functions keep nothing between page visits, so they work with [swup](https://swup.js.org/).
Bind the click handlers of elements inside the swup container again after each visit:

```javascript
const init = () => {
    document.querySelectorAll('#swup .accordions__item--heading').forEach(el => {
        el.addEventListener('click', () => slideToggle(el.nextElementSibling, 500));
    });
};

init();
swup.hooks.on('page:view', init);
```

Handlers on elements outside the container, such as a menu in the header, are bound once.
A slide that is running when the visitor leaves the page does no harm.

# **LICENSE**

[MIT](LICENSE). Free to use, change and share, in private and commercial projects.
