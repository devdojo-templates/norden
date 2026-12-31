/*
    Norden — the only JavaScript on the site.

    Everything here is an enhancement: the layout adds a `js` class to the
    document before first paint, and site.css hides [data-reveal] elements
    only inside that class. With JavaScript switched off, or if this file
    fails to load, nothing is ever hidden.

    Pages change in place (the layout's <body> carries
    data-instant-navigation): setUp() runs once for the document, then again
    for each new <main> the runtime swaps in, dropping the previous page's
    observer first. The header persists across those swaps, so its
    disclosure is simply closed on each one.
*/
(function () {
    'use strict'

    var observer = null

    function setUp(root) {
        // The previous page's observer watched elements that are gone now.
        if (observer) {
            observer.disconnect()
            observer = null
        }

        var reveals = root.querySelectorAll('[data-reveal]')

        if (!reveals.length) {
            return
        }

        // No observer support, or the visitor asked for less motion: show
        // everything immediately and do nothing else.
        if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            for (var i = 0; i < reveals.length; i++) {
                reveals[i].classList.add('is-visible')
            }

            return
        }

        observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return
                }

                entry.target.classList.add('is-visible')
                observer.unobserve(entry.target)
            })
        }, {
            rootMargin: '0px 0px -12% 0px',
            threshold: 0.05,
        })

        reveals.forEach(function (element) {
            // Anything already on screen at load reveals straight away rather
            // than waiting for a scroll that may never come.
            observer.observe(element)
        })
    }

    setUp(document)

    document.addEventListener('instant:navigated', function (event) {
        // The mobile disclosure lives in the persistent header: a visitor
        // who picked a page from it lands with it closed.
        var menus = document.querySelectorAll('header details[open]')

        for (var i = 0; i < menus.length; i++) {
            menus[i].removeAttribute('open')
        }

        setUp(event.detail.main)
    })
})()
