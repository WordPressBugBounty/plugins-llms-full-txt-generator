/**
 * Deactivation feedback modal for LLMS Full TXT Generator.
 * Never blocks deactivation: follows the original link when the request finishes or after 3 seconds.
 */
( function () {
	'use strict';

	var cfg = window.llmsDeactivationFeedback;
	if ( ! cfg ) {
		return;
	}

	var overlay = document.getElementById( cfg.modalId );
	var row = document.querySelector( 'tr[data-plugin="' + cfg.plugin + '"]' );
	var link = row ? row.querySelector( '.deactivate a' ) : null;
	if ( ! overlay || ! link ) {
		return;
	}

	var form = overlay.querySelector( 'form' );
	var contact = form.querySelector( '.acofb-contact > .acofb-check' );
	var nameInput = form.querySelector( 'input[name="name"]' );
	var emailInput = form.querySelector( 'input[name="email"]' );
	var sendBtn = form.querySelector( '[data-acofb-action="send"]' );
	var buttons = form.querySelectorAll( '.acofb-btn' );
	var deactivateUrl = link.getAttribute( 'href' );
	var lastFocus = null;
	var busy = false;

	function focusables() {
		return Array.prototype.filter.call(
			overlay.querySelectorAll( 'a[href], button, input, textarea, select' ),
			function ( el ) {
				return ! el.disabled && el.offsetParent !== null;
			}
		);
	}

	function syncContact() {
		// Disabled inputs are skipped by validation and never sent.
		nameInput.disabled = ! contact.checked;
		emailInput.disabled = ! contact.checked;
	}

	function open() {
		lastFocus = document.activeElement;
		overlay.hidden = false;
		document.body.style.overflow = 'hidden';
		var first = form.querySelector( 'input[name="reason"]:checked' ) || form.querySelector( 'input[name="reason"]' );
		if ( first ) {
			first.focus();
		}
	}

	function close() {
		if ( busy ) {
			return;
		}
		overlay.hidden = true;
		document.body.style.overflow = '';
		if ( lastFocus && lastFocus.focus ) {
			lastFocus.focus();
		}
	}

	function deactivate() {
		window.location.href = deactivateUrl;
	}

	function setBusy( btn, label ) {
		busy = true;
		Array.prototype.forEach.call( buttons, function ( b ) {
			b.disabled = true;
		} );
		if ( btn && label ) {
			btn.textContent = label;
		}
	}

	link.addEventListener( 'click', function ( e ) {
		e.preventDefault();
		open();
	} );

	contact.addEventListener( 'change', syncContact );
	syncContact();

	form.addEventListener( 'submit', function ( e ) {
		e.preventDefault();
		if ( busy ) {
			return;
		}

		var reason = form.querySelector( 'input[name="reason"]:checked' );
		if ( ! reason || ! form.checkValidity() ) {
			form.reportValidity();
			return;
		}

		var details = reason.parentNode.querySelector( 'textarea' );
		var body = new URLSearchParams();
		body.append( 'action', cfg.action );
		body.append( 'nonce', cfg.nonce );
		body.append( 'reason', reason.value );
		body.append( 'reason_details', details ? details.value : '' );
		body.append( 'consent', contact.checked ? '1' : '0' );
		if ( contact.checked ) {
			body.append( 'name', nameInput.value );
			body.append( 'email', emailInput.value );
		}

		setBusy( sendBtn, cfg.i18n.sending );

		var done = false;
		function finish() {
			if ( ! done ) {
				done = true;
				deactivate();
			}
		}

		window.setTimeout( finish, 3000 );

		if ( ! window.fetch ) {
			finish();
			return;
		}

		window.fetch( cfg.ajaxUrl, { method: 'POST', credentials: 'same-origin', body: body } ).then( finish, finish );
	} );

	form.addEventListener( 'click', function ( e ) {
		var btn = e.target.closest ? e.target.closest( '[data-acofb-action]' ) : null;
		if ( ! btn ) {
			return;
		}
		var action = btn.getAttribute( 'data-acofb-action' );
		if ( 'skip' === action ) {
			setBusy();
			deactivate();
		} else if ( 'cancel' === action ) {
			close();
		}
	} );

	// Click on the backdrop closes the modal.
	overlay.addEventListener( 'mousedown', function ( e ) {
		if ( e.target === overlay ) {
			close();
		}
	} );

	overlay.addEventListener( 'keydown', function ( e ) {
		if ( 'Escape' === e.key ) {
			e.preventDefault();
			close();
			return;
		}
		if ( 'Tab' !== e.key ) {
			return;
		}
		// Keep focus inside the dialog.
		var items = focusables();
		if ( ! items.length ) {
			return;
		}
		var first = items[ 0 ];
		var last = items[ items.length - 1 ];
		if ( e.shiftKey && document.activeElement === first ) {
			e.preventDefault();
			last.focus();
		} else if ( ! e.shiftKey && document.activeElement === last ) {
			e.preventDefault();
			first.focus();
		}
	} );
} )();
