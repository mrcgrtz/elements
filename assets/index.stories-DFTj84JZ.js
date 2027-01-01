import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{f,n as e,p,r,s,u}from"./iframe-W4MwvLLe.js";import{a,i,n as l,r as o,t}from"./define-DxRgFB6f.js";var d;function c(){return(c=n((()=>{e(),l(),d=class extends r{static{this.shadowRootOptions={...r.shadowRootOptions,delegatesFocus:!0}}static{this.properties={label:{type:String},labelActive:{type:String,attribute:`label-active`},open:{type:Boolean,reflect:!0}}}static{this.styles=u`
		:host {
			display: inline-block;
			inline-size: 2em;
			block-size: 1.5em;
		}

		button {
			position: relative;
			margin: 0;
			padding: 0;
			border: 0;
			inline-size: 100%;
			block-size: 100%;
			color: inherit;
			background: none;
			appearance: none;
			cursor: pointer;
		}

		.lines,
		.lines::before,
		.lines::after {
			display: block;
			position: absolute;
			border-radius: 4px;
			inline-size: 100%;
			block-size: 4px;
			background-color: currentcolor;
			transition-property: transform;
			transition-duration: 0.2s;
			transition-timing-function: ease;
		}

		.lines {
			inset-block-start: 50%;
			margin-block-start: -2px;
		}

		.lines::before,
		.lines::after {
			content: '';
		}

		.lines::before {
			inset-block-start: -10px;
			transition:
				inset-block-start 0.1s 0.25s ease-in,
				opacity 0.1s ease-in;
		}

		.lines::after {
			inset-block-end: -10px;
			transition:
				inset-block-end 0.1s 0.25s ease-in,
				transform 0.22s cubic-bezier(0.55, 0.055, 0.675, 0.19);
		}

		:host([open]) .lines {
			transform: rotate(225deg);
			transition-delay: 0.12s;
			transition-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
		}

		:host([open]) .lines::before {
			inset-block-start: 0;
			opacity: 0;
			transition:
				inset-block-start 0.1s ease-out,
				opacity 0.1s 0.12s ease-out;
		}

		:host([open]) .lines::after {
			inset-block-end: 0;
			transform: rotate(-90deg);
			transition:
				inset-block-end 0.1s ease-out,
				transform 0.22s 0.12s cubic-bezier(0.215, 0.61, 0.355, 1);
		}
	`}constructor(){super(),this.handleClick=()=>{this.open=!this.open,this.dispatchEvent(new CustomEvent(`toggle`,{detail:{open:this.open},bubbles:!0,composed:!0}))},this.label=`Menü anzeigen`,this.labelActive=`Menü ausblenden`,this.open=!1}render(){return s`
			<button
				part="button"
				type="button"
				aria-expanded=${this.open?`true`:`false`}
				aria-label=${this.open?this.labelActive:this.label}
				@click=${this.handleClick}
			>
				<span class="lines" aria-hidden="true"></span>
			</button>
		`}},t(`mg-hamburger-button`,d)})))()}var m,h,g,_,v,y,b;function x(){return(x=n((()=>{f(),e(),i(),c(),p(),{expect:m,fn:h,userEvent:g}=__STORYBOOK_MODULE_TEST__,_={title:`Design System/Components`,component:`mg-hamburger-button`,args:{label:`Menü anzeigen`,labelActive:`Menü ausblenden`,open:!1,onToggle:h()},render:({label:n,labelActive:f,open:e,onToggle:p})=>s`
		<mg-hamburger-button
			style="position: absolute; inset-block-start: 20px; inset-inline-start: 20px"
			label=${n}
			label-active=${f}
			?open=${e}
			@toggle=${p}
		></mg-hamburger-button>
	`},v={name:`Hamburger button`,async play({args:n,canvasElement:f,step:e}){let p=await o(f,`mg-hamburger-button`),r=a(p).querySelector(`button`);await m(p).toBeInstanceOf(d),await m(r).toHaveAccessibleName(`Menü anzeigen`),await m(r).toHaveAttribute(`aria-expanded`,`false`),await e(`opens on click`,async()=>{await g.click(r),await p.updateComplete,await m(p).toHaveAttribute(`open`),await m(r).toHaveAccessibleName(`Menü ausblenden`),await m(r).toHaveAttribute(`aria-expanded`,`true`),await m(n.onToggle).toHaveBeenLastCalledWith(m.objectContaining({detail:{open:!0}}))}),await e(`closes on another click`,async()=>{await g.click(r),await p.updateComplete,await m(p).not.toHaveAttribute(`open`),await m(r).toHaveAccessibleName(`Menü anzeigen`),await m(n.onToggle).toHaveBeenLastCalledWith(m.objectContaining({detail:{open:!1}})),await m(n.onToggle).toHaveBeenCalledTimes(2)})}},y={name:`Hamburger button, with custom labels`,tags:[`test-only`],args:{label:`Show menu`,labelActive:`Hide menu`,open:!0},async play({canvasElement:n}){let f=await o(n,`mg-hamburger-button`),e=a(f).querySelector(`button`);await m(e).toHaveAccessibleName(`Hide menu`),await m(e).toHaveAttribute(`aria-expanded`,`true`)}},b=[`HamburgerButtonStory`,`CustomLabelsHamburgerButtonStory`]})))()}x();export{y as CustomLabelsHamburgerButtonStory,v as HamburgerButtonStory,b as __namedExportsOrder,_ as default};