import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,n,p as r,r as i,s as a,u as o}from"./iframe-XO2BhMNy.js";import{a as s,i as c,n as l,r as u,t as d}from"./define-DxFb6Pp_.js";var f;function p(){return(p=e((()=>{n(),l(),f=class extends i{static{this.shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0}}static{this.properties={label:{type:String},labelActive:{type:String,attribute:`label-active`},open:{type:Boolean,reflect:!0}}}static{this.styles=o`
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
	`}constructor(){super(),this.handleClick=()=>{this.open=!this.open,this.dispatchEvent(new CustomEvent(`toggle`,{detail:{open:this.open},bubbles:!0,composed:!0}))},this.label=`Menü anzeigen`,this.labelActive=`Menü ausblenden`,this.open=!1}render(){return a`
			<button
				part="button"
				type="button"
				aria-expanded=${this.open?`true`:`false`}
				aria-label=${this.open?this.labelActive:this.label}
				@click=${this.handleClick}
			>
				<span class="lines" aria-hidden="true"></span>
			</button>
		`}},d(`mg-hamburger-button`,f)})))()}var m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),n(),c(),p(),r(),{expect:m,fn:h,userEvent:g}=__STORYBOOK_MODULE_TEST__,_={title:`Design System/Components`,component:`mg-hamburger-button`,args:{label:`Menü anzeigen`,labelActive:`Menü ausblenden`,open:!1,onToggle:h()},render:({label:e,labelActive:t,open:n,onToggle:r})=>a`
		<mg-hamburger-button
			style="position: absolute; inset-block-start: 20px; inset-inline-start: 20px"
			label=${e}
			label-active=${t}
			?open=${n}
			@toggle=${r}
		></mg-hamburger-button>
	`},v={name:`Hamburger button`,async play({args:e,canvasElement:t,step:n}){let r=await u(t,`mg-hamburger-button`),i=s(r).querySelector(`button`);await m(r).toBeInstanceOf(f),await m(i).toHaveAccessibleName(`Menü anzeigen`),await m(i).toHaveAttribute(`aria-expanded`,`false`),await n(`opens on click`,async()=>{await g.click(i),await r.updateComplete,await m(r).toHaveAttribute(`open`),await m(i).toHaveAccessibleName(`Menü ausblenden`),await m(i).toHaveAttribute(`aria-expanded`,`true`),await m(e.onToggle).toHaveBeenLastCalledWith(m.objectContaining({detail:{open:!0}}))}),await n(`closes on another click`,async()=>{await g.click(i),await r.updateComplete,await m(r).not.toHaveAttribute(`open`),await m(i).toHaveAccessibleName(`Menü anzeigen`),await m(e.onToggle).toHaveBeenLastCalledWith(m.objectContaining({detail:{open:!1}})),await m(e.onToggle).toHaveBeenCalledTimes(2)})}},y={name:`Hamburger button, with custom labels`,tags:[`test-only`],args:{label:`Show menu`,labelActive:`Hide menu`,open:!0},async play({canvasElement:e}){let t=await u(e,`mg-hamburger-button`),n=s(t).querySelector(`button`);await m(n).toHaveAccessibleName(`Hide menu`),await m(n).toHaveAttribute(`aria-expanded`,`true`)}},b=[`HamburgerButtonStory`,`CustomLabelsHamburgerButtonStory`]})))()}x();export{y as CustomLabelsHamburgerButtonStory,v as HamburgerButtonStory,b as __namedExportsOrder,_ as default};