## Solution

Copy paste, then click "Get Taco's Recommendation": 

`https://taco-spolsky.github.io/?____valueOf#|checksum=9861729|Lauren`

## Explanation

To solve this, we need to work backwards. First, look at the [`CandidateChooser.recommend`](https://github.com/taco-spolsky/taco-spolsky.github.io/blob/master/index.html#L64) function, since that is invoked when the recommend button is clicked. We know that [`random`](https://github.com/taco-spolsky/taco-spolsky.github.io/blob/master/index.html#L69) will always a positive value from 0 - 1, so it appears on first glance that the [conditional](https://github.com/taco-spolsky/taco-spolsky.github.io/blob/master/index.html#L70-L76) will always set `this.name` to `Taco Spolsky`, which isn't what we want. In other words, we need to find a value for `levelMap[level]` that will be `false` for each of those conditionals.

If you look at `window.levelMap` in your console:

![](http://i.imgur.com/i7MIDkC.png)

You'll notice that the object has more properties than the ones defined on the [object literal](https://github.com/taco-spolsky/taco-spolsky.github.io/blob/master/index.html#L7-L11). This is because all object instances inherit from `Object`, so `Object.prototype` properties are available on it. This means that if we can get `level` to return a string that is the name of a prototype method, we would have made a small breakthrough. I'll explain why in a minute.

`levelMap['valueOf']` returns a reference to the prototype method, but doesn't invoke it. 

```js
levelMap['valueOf'] // function valueOf() { [native code] }
```

When you do [comparions in JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Comparison_Operators), type coercion is first performed so that the left and right hand sides of the operator can be compared. In this case, the operators used in the conditional are `<`, `>` and `==`. What happens when you compare a number to a non-number? JavaScript will coerce the non-number into a number, and because our value is a function reference, we'll get `NaN` (which funnily enough [*is* a number](levelMap['valueOf'])).

```js
+levelMap['valueOf'] // NaN
Number(levelMap['valueOf']) // NaN

typeof NaN // "number" 
```

This means that the conditional will now compare `random` with `NaN`. It happens that any number compared with `NaN` will be `false`, which means that the function will no longer reset `this.name` to `Taco Spolsky`, so [`validate`](https://github.com/taco-spolsky/taco-spolsky.github.io/blob/master/index.html#L81-L85) will now be called if we can somehow set `this.name` to be something else. If you throw a breakpoint into the `recommend` function, `this` refers to the `window` object.

Now we'll need to look at [these lines of code](https://github.com/taco-spolsky/taco-spolsky.github.io/blob/master/index.html#L42-L55). 

WIP