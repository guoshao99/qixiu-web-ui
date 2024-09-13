import { isMobile } from '@/utils/is';

/*
 * Magazine sample
*/
// 键盘按下事件
export function keydown() {
    // Using arrow keys to turn the page
    $(document).keydown(function (e) {
        var previous = 37, next = 39, esc = 27;
        switch (e.keyCode) {
            case previous:
                // left arrow
                $('.magazine').turn('previous');
                e.preventDefault();
                break;
            case next:
                //right arrow
                $('.magazine').turn('next');
                e.preventDefault();
                break;
            case esc:
                // $('.magazine-viewport').zoom('zoomOut');
                e.preventDefault();
                break;
        }
    });
}


// Set the width and height for the viewport
export function resizeViewport() {

    var width = $(window).width(),
    height = $(window).height(),
    options = $('.magazine').turn('options');

    $('.magazine').removeClass('animated');

    $('.magazine-viewport').css({
        width: width,
        height: height
    }).zoom('resize');

    if ($('.magazine').turn('zoom') == 1) {
        var bound = calculateBound({
            width: options.width,
            height: options.height,
            boundWidth: Math.min(options.width, width),
            boundHeight: Math.min(options.height, height)
        });

        if (bound.width % 2 !== 0) bound.width -= 1;

        if (bound.width != $('.magazine').width() || bound.height != $('.magazine').height()) {

            $('.magazine').turn('size', bound.width, bound.height);

            if ($('.magazine').turn('page') == 1 && !isMobile()) $('.magazine').turn('peel', 'br'); 

        }

        $('.magazine').css({
            top: -bound.height / 2,
            left: -bound.width / 2
        });
    }

    $('.magazine').addClass('animated');

}


// Width of the flipbook when zoomed in
export function largeMagazineWidth() {
    return 2214;
}


// Calculate the width and height of a square within another square
export function calculateBound(d) {
    var bound = {
        width: d.width,
        height: d.height
    };
    if (bound.width > d.boundWidth || bound.height > d.boundHeight) {
        var rel = bound.width / bound.height;
        if (d.boundWidth / rel > d.boundHeight && d.boundHeight * rel <= d.boundWidth) {
            bound.width = Math.round(d.boundHeight * rel);
            bound.height = d.boundHeight;
        } else {
            bound.width = d.boundWidth;
            bound.height = Math.round(d.boundWidth / rel);
        }
    }
    return bound;
}