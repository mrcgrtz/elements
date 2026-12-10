import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,n,p as r,r as i,s as a,u as o}from"./iframe-XO2BhMNy.js";import{a as s,i as c,n as l,r as u,t as d}from"./define-DxFb6Pp_.js";var f;function p(){return(p=e((()=>{n(),l(),f=class extends i{static{this.formAssociated=!0}static{this.shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0}}static{this.properties={type:{type:String,reflect:!0},disabled:{type:Boolean,reflect:!0},formDisabled:{state:!0}}}static{this.styles=o`
		:host {
			--button-branding: var(--branding, oklch(55% 0.2211 349.43deg));

			display: inline-block;
		}

		button {
			display: inline-block;
			margin: 0;
			padding-block: 0.25rem;
			padding-inline: 1rem;
			border: 0;
			border-radius: 0.25rem;
			font-size: inherit;
			font-family: var(--font, system-ui);
			font-weight: 600;
			line-height: inherit;
			color: oklch(100% 0 0deg);
			background-color: var(--button-branding);
			box-sizing: border-box;
			appearance: none;
			cursor: pointer;
			transition:
				background-color 0.15s,
				translate 0.1s;
		}

		button:hover {
			background-color: color-mix(
				in oklch,
				var(--button-branding),
				oklch(0% 0 0deg) 18%
			);
		}

		button:active {
			translate: 0 1px;
		}

		button:focus-visible {
			outline: 2px solid var(--button-branding);
			outline-offset: 2px;
		}

		@media (prefers-reduced-motion: reduce) {
			button {
				transition: none;
			}
		}
	`}constructor(){super(),this.handleClick=()=>{let e=this.closest(`form`);this.type===`submit`?e?.requestSubmit():this.type===`reset`&&e?.reset()},this.type=`button`,this.disabled=!1,this.formDisabled=!1}formDisabledCallback(e){this.formDisabled=e}render(){return a`
			<button
				part="button"
				type="button"
				?disabled=${this.disabled||this.formDisabled}
				@click=${this.handleClick}
			>
				<slot></slot>
			</button>
		`}},d(`mg-button`,f)})))()}var m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{t(),n(),c(),p(),r(),{expect:m,fn:h,userEvent:g}=__STORYBOOK_MODULE_TEST__,_={title:`Design System/Components`,component:`mg-button`,argTypes:{type:{options:[`button`,`submit`,`reset`],control:{type:`radio`}}},args:{label:`Lorem ipsum`,type:`button`,disabled:!1},render:({label:e,type:t,disabled:n})=>a`
		<mg-button type=${t} ?disabled=${n}>${e}</mg-button>
	`},v=e=>s(e).querySelector(`button`),y=({label:e,type:t,onSubmit:n})=>a`
	<form
		@submit=${e=>{e.preventDefault(),n(e)}}
	>
		<mg-button type=${t}>${e}</mg-button>
	</form>
`,b={name:`Button`,async play({canvasElement:e}){let t=await u(e,`mg-button`);await m(t).toBeInstanceOf(f),await m(t).toHaveAttribute(`type`,`button`),await m(t).toHaveTextContent(`Lorem ipsum`),await m(v(t)).toBeEnabled()}},x={name:`Button, disabled`,tags:[`test-only`],args:{disabled:!0},async play({canvasElement:e}){let t=await u(e,`mg-button`);await m(v(t)).toBeDisabled()}},S={name:`Button, in a disabled fieldset`,tags:[`test-only`],render:({label:e})=>a`
		<fieldset disabled><mg-button>${e}</mg-button></fieldset>
	`,async play({canvasElement:e}){let t=await u(e,`mg-button`);await m(v(t)).toBeDisabled(),e.querySelector(`fieldset`).disabled=!1,await t.updateComplete,await m(v(t)).toBeEnabled()}},C={name:`Button, submitting a form`,tags:[`test-only`],args:{type:`submit`,onSubmit:h()},render:y,async play({args:e,canvasElement:t}){let n=await u(t,`mg-button`);await g.click(v(n)),await m(e.onSubmit).toHaveBeenCalledOnce()}},w={name:`Button, inside a form`,tags:[`test-only`],args:{onSubmit:h()},render:y,async play({args:e,canvasElement:t}){let n=await u(t,`mg-button`);await g.click(v(n)),await m(e.onSubmit).not.toHaveBeenCalled()}},T={name:`Button, resetting a form`,tags:[`test-only`],args:{type:`reset`,label:`Reset`},render:({label:e,type:t})=>a`
		<form>
			<input name="name" value="Abbott" aria-label="Name" />
			<mg-button type=${t}>${e}</mg-button>
		</form>
	`,async play({canvasElement:e}){let t=await u(e,`mg-button`),n=e.querySelector(`input`);await g.clear(n),await g.type(n,`Costello`),await m(n).toHaveValue(`Costello`),await g.click(v(t)),await m(n).toHaveValue(`Abbott`)}},E={name:`Button, outside of a form`,tags:[`test-only`],args:{type:`submit`},async play({canvasElement:e}){let t=await u(e,`mg-button`);await g.click(v(t)),t.type=`reset`,await t.updateComplete,await g.click(v(t))}},D=[`ButtonStory`,`DisabledButtonStory`,`FieldsetButtonStory`,`SubmitButtonStory`,`PlainButtonStory`,`ResetButtonStory`,`FormlessButtonStory`]})))()}O();export{b as ButtonStory,x as DisabledButtonStory,S as FieldsetButtonStory,E as FormlessButtonStory,w as PlainButtonStory,T as ResetButtonStory,C as SubmitButtonStory,D as __namedExportsOrder,_ as default};