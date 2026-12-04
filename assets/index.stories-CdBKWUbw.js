import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,n,r,s as i,u as a}from"./iframe-maK0uxLH.js";import{a as o,i as s,n as c,r as l,t as u}from"./define-DxFb6Pp_.js";var d;function f(){return(f=e((()=>{n(),c(),d=class extends r{static{this.shadowRootOptions={...r.shadowRootOptions,delegatesFocus:!0}}static{this.properties={label:{type:String},open:{type:Boolean,reflect:!0},until:{type:String}}}static{this.styles=a`
		:host {
			--spoiler-quote: var(
				--quote,
				light-dark(
					oklch(71% 0.1793 125.62deg),
					oklch(94% 0.1793 124.53deg)
				)
			);
			--spoiler-page: var(
				--page,
				light-dark(oklch(99% 0 0deg), oklch(27% 0 159.46deg))
			);
			--spoiler-emphasis: var(
				--emphasis,
				light-dark(oklch(17% 0 266.68deg), oklch(99% 0 0deg))
			);

			display: block;
			position: relative;
			border-radius: 0.5em;
		}

		/* Keeps the margins of slotted content inside, so the cover spans them. */
		.content {
			display: flow-root;
		}

		.content:focus {
			outline: 0;
		}

		button {
			display: flex;
			position: absolute;
			inset: 0;
			z-index: 1;
			inline-size: 100%;
			overflow: hidden;
			margin: 0;
			padding: 0;
			border: 1px solid var(--spoiler-quote);
			border-radius: 0.5em;
			font-size: inherit;
			font-family: inherit;
			font-weight: 600;
			text-transform: uppercase;
			color: var(--spoiler-emphasis);
			background-color: transparent;
			background-image: repeating-linear-gradient(
				135deg,
				var(--spoiler-quote),
				var(--spoiler-quote) 20px,
				var(--spoiler-page) 20px,
				var(--spoiler-page) 40px
			);
			box-sizing: border-box;
			cursor: pointer;
		}

		.label {
			position: absolute;
			inset-block-start: 0;
			inset-inline: 0;
			padding-block: 0.5em;
			padding-inline: 1em;
			color: var(--spoiler-emphasis);
			background-color: var(--spoiler-page);
			letter-spacing: 0.25ex;
		}

		@media (width >= 740px) {
			.label {
				inset-block-start: 50%;
				inset-inline: 50% auto;
				border: 1px solid var(--spoiler-quote);
				border-radius: 2em;
				translate: -50% -50%;
				white-space: nowrap;
			}
		}
	`}constructor(){super(),this.handleClick=async()=>{this.open=!0,this.dispatchEvent(new CustomEvent(`toggle`,{detail:{open:!0},bubbles:!0,composed:!0})),await this.updateComplete,this.renderRoot.querySelector(`.content`).focus()},this.label=`Spoiler anzeigen`,this.open=!1}get isCovered(){return!this.open&&(this.until===void 0||new Date(this.until)>new Date)}render(){let{isCovered:e}=this;return i`
			${e?i`<button
							part="button"
							type="button"
							@click=${this.handleClick}
						>
							<span class="label">${this.label}</span>
						</button>`:t}
			<div
				class="content"
				part="content"
				tabindex="-1"
				?inert=${e}
			>
				<slot></slot>
			</div>
		`}},u(`mg-spoiler`,d)})))()}var p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),s(),f(),{expect:p,fn:m,userEvent:h}=__STORYBOOK_MODULE_TEST__,g={title:`Design System/Components`,component:`mg-spoiler`,args:{label:`Spoiler anzeigen`,open:!1,onToggle:m()},render:({label:e,open:n,until:r,onToggle:a})=>i`
		<mg-spoiler
			label=${e}
			?open=${n}
			until=${r??t}
			@toggle=${a}
		>
			<p>
				Bruce Willis ist die ganze Zeit
				<a href="https://de.wikipedia.org/wiki/The_Sixth_Sense">tot</a>.
			</p>
		</mg-spoiler>
	`},_=e=>o(e).querySelector(`button`),v=e=>o(e).querySelector(`.content`),y={name:`Spoiler`,async play({args:e,canvasElement:t,step:n}){let r=await l(t,`mg-spoiler`);await p(r).toBeInstanceOf(d),await p(_(r)).toHaveAccessibleName(`Spoiler anzeigen`),await p(v(r)).toHaveAttribute(`inert`),await n(`keeps the covered content from being focused`,async()=>{let e=r.querySelector(`a`);e.focus(),await p(e).not.toHaveFocus()}),await n(`uncovers on click`,async()=>{await h.click(_(r)),await r.updateComplete,await p(r).toHaveAttribute(`open`),await p(_(r)).toBeNull(),await p(v(r)).not.toHaveAttribute(`inert`),await p(r.shadowRoot.activeElement).toBe(v(r)),await p(e.onToggle).toHaveBeenCalledOnce(),await p(e.onToggle).toHaveBeenCalledWith(p.objectContaining({detail:{open:!0}}))})}},b={name:`Spoiler, until a future date`,tags:[`test-only`],args:{until:`2999-12-31`,label:`Show spoiler`},async play({canvasElement:e}){let t=await l(e,`mg-spoiler`);await p(_(t)).toHaveAccessibleName(`Show spoiler`)}},x={name:`Spoiler, until a past date`,tags:[`test-only`],args:{until:`1999-04-17`},async play({canvasElement:e}){let t=await l(e,`mg-spoiler`);await p(_(t)).toBeNull(),await p(v(t)).not.toHaveAttribute(`inert`)}},S={name:`Spoiler, until an invalid date`,tags:[`test-only`],args:{until:`irgendwann`},async play({canvasElement:e}){let t=await l(e,`mg-spoiler`);await p(_(t)).toBeNull()}},C={name:`Spoiler, open`,tags:[`test-only`],args:{open:!0},async play({canvasElement:e}){let t=await l(e,`mg-spoiler`);await p(_(t)).toBeNull()}},w=[`SpoilerStory`,`FutureSpoilerStory`,`ExpiredSpoilerStory`,`InvalidSpoilerStory`,`OpenSpoilerStory`]})))()}T();export{x as ExpiredSpoilerStory,b as FutureSpoilerStory,S as InvalidSpoilerStory,C as OpenSpoilerStory,y as SpoilerStory,w as __namedExportsOrder,g as default};