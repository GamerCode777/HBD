

// variables
var $win = $(window);
var clientWidth = $win.width();
var clientHeight = $win.height();

$(window).resize(function() {
    var newWidth = $win.width();
    var newHeight = $win.height();
    if (newWidth != clientWidth && newHeight != clientHeight) {
        location.replace(location);
    }
});

(function($) {
    $.fn.typewriter = function() {
        this.each(function() {
            var $ele = $(this), str = $ele.html(), progress = 0;
            $ele.html('');

            var TYPING_SPEED = 35;       // ← ms per character
            var BLINK_SPEED = 100;       // ← ms per cursor blink
            var LINE_PAUSE = 0;        // ← ms pause after each line

            var cursorVisible = true;
            var typing = false;

            // cursor blink runs independently
            var cursorTimer = setInterval(function() {
                if (!typing) {
                    cursorVisible = !cursorVisible;
                    $ele.html(str.substring(0, progress) + (cursorVisible ? '_' : ''));
                }
            }, BLINK_SPEED);

            var typeNext = function() {
                if (progress >= str.length) {
                    clearInterval(cursorTimer);
                    $ele.html(str.substring(0, progress)); // remove cursor at end
                    return;
                }

                var current = str.substr(progress, 1);
                if (current == '<') {
                    // skip HTML tag instantly
                    progress = str.indexOf('>', progress) + 1;
                    typeNext();
                    return;
                }

                typing = true;
                progress++;
                $ele.html(str.substring(0, progress) + '_');
                typing = false;

                // pause after each <br> tag
                var upcoming = str.substr(progress, 4);
                if (upcoming == '<br>') {
                    setTimeout(typeNext, LINE_PAUSE);  // ← pause after line
                } else {
                    setTimeout(typeNext, TYPING_SPEED); // ← normal char speed
                }
            };

            typeNext();
        });
        return this;
    };
})(jQuery);

function timeElapse(date){
	var current = Date();
	var seconds = (Date.parse(current) - Date.parse(date)) / 1000;
	var days = Math.floor(seconds / (3600 * 24));
	seconds = seconds % (3600 * 24);
	var hours = Math.floor(seconds / 3600);
	if (hours < 10) {
		hours = "0" + hours;
	}
	seconds = seconds % 3600;
	var minutes = Math.floor(seconds / 60);
	if (minutes < 10) {
		minutes = "0" + minutes;
	}
	seconds = seconds % 60;
	if (seconds < 10) {
		seconds = "0" + seconds;
	}
	var result = "Days <span class=\"digit\">" + days + "</span> Hours <span class=\"digit\">" + hours + "</span> Minutes <span class=\"digit\">" + minutes; 
	$("#clock").html(result);

	var text = "THE WORLD JUST GOT LUCKIER SINCE ";
	$("#message-box").html(text);

}