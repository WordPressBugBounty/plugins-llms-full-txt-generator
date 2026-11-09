/**
 * Acowebs newsletter opt-in notice for LLMS Full TXT Generator.
 */
( function () {
	'use strict';

	var cfg = window.llmsNewsletterOptin;
	var root = cfg ? document.getElementById( cfg.noticeId ) : null;
	if ( ! root || ! window.fetch ) {
		return;
	}

	var form = root.querySelector( 'form' );
	var body = root.querySelector( '[data-acofb-step="form"]' );
	var thanks = root.querySelector( '[data-acofb-step="thanks"]' );
	var msg = root.querySelector( '.acofb-msg' );
	var submit = root.querySelector( '[data-acofb-action="subscribe"]' );

	function post( params ) {
		var data = new URLSearchParams();
		Object.keys( params ).forEach( function ( key ) {
			data.append( key, params[ key ] );
		} );
		return window.fetch( cfg.ajaxUrl, { method: 'POST', credentials: 'same-origin', body: data } )
			.then( function ( res ) {
				return res.json();
			} );
	}

	function showMessage( text, isError ) {
		msg.textContent = text || '';
		msg.classList.toggle( 'acofb-msg--error', !! isError );
	}

	form.addEventListener( 'submit', function ( e ) {
		e.preventDefault();
		if ( ! form.checkValidity() ) {
			form.reportValidity();
			return;
		}

		submit.disabled = true;
		showMessage( cfg.i18n.subscribing, false );

		post( {
			action: 'llms_newsletter_optin',
			nonce: cfg.subscribeNonce,
			name: form.elements.name.value,
			email: form.elements.email.value,
			website: form.elements.website.value,
		} )
			.then( function ( json ) {
				if ( json && json.success ) {
					body.hidden = true;
					thanks.hidden = false;
					thanks.focus();
					return;
				}
				throw new Error( json && json.data && json.data.message ? json.data.message : cfg.i18n.error );
			} )
			.catch( function ( err ) {
				submit.disabled = false;
				showMessage( err && err.message ? err.message : cfg.i18n.error, true );
			} );
	} );

	root.addEventListener( 'click', function ( e ) {
		var btn = e.target.closest ? e.target.closest( '[data-acofb-action="dismiss"]' ) : null;
		if ( ! btn ) {
			return;
		}
		root.parentNode.removeChild( root );
		post( { action: 'llms_newsletter_dismiss', nonce: cfg.dismissNonce } ).catch( function () {} );
	} );
} )();
