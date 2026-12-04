import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,n,r,s as i,u as a}from"./iframe-maK0uxLH.js";import{a as o,i as s,n as c,r as l,t as u}from"./define-DxFb6Pp_.js";var d,f;function p(){return(p=e((()=>{n(),c(),d=e=>{try{let{name:t,artist:n,url:r}=JSON.parse(e);return typeof t==`string`&&typeof n==`string`&&typeof r==`string`&&RegExp(`^https?:\\/\\/`,`iv`).test(r)?{name:t,artist:n,url:r}:void 0}catch{return}},f=class extends r{static{this.properties={src:{type:String},interval:{type:Number},label:{type:String},track:{attribute:!1}}}static{this.styles=a`
		:host {
			display: block;
			font-family: var(--font, system-ui);
			font-size: 0.75rem;
		}

		p {
			display: flex;
			gap: 1ex;
			align-items: center;
			margin: 0;
			fill: currentcolor;
		}

		svg {
			flex-shrink: 0;
			overflow: visible;
		}

		rect {
			transform-origin: bottom;
			animation: bounce 2.2s ease infinite alternate;
		}

		rect:nth-child(2) {
			animation-delay: -2.2s;
		}

		rect:nth-child(3) {
			animation-delay: -3.7s;
		}

		@media (prefers-reduced-motion: reduce) {
			rect {
				animation: none;
			}
		}

		@keyframes bounce {
			10% {
				transform: scaleY(0.3);
			}

			30% {
				transform: scaleY(1);
			}

			60% {
				transform: scaleY(0.5);
			}

			80% {
				transform: scaleY(0.75);
			}

			100% {
				transform: scaleY(0.6);
			}
		}

		span {
			inline-size: 100%;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}

		a {
			color: var(
				--emphasis,
				light-dark(oklch(17% 0 266.68deg), oklch(99% 0 0deg))
			);
			text-decoration: none;
		}

		a:is(:hover, :focus, :active) {
			text-decoration: underline;
		}
	`}constructor(){super(),this.updatedAt=0,this.refresh=async()=>{if(document.hidden)return;this.request?.abort();let e=new AbortController;this.request=e,this.updatedAt=Date.now();let t=await fetch(this.src,{headers:{accept:`application/json`},signal:e.signal}).catch(()=>void 0),n=t?.ok?await t.text().catch(()=>void 0):void 0;n!==void 0&&(this.track=n===``?void 0:d(n))},this.handleVisibilityChange=()=>{document.hidden?clearInterval(this.timer):(Date.now()-this.updatedAt>=this.interval&&this.refresh(),this.poll())},this.src=`https://api.marcgoertz.de/v1/now-playing.json`,this.interval=12e4,this.label=`Ich höre gerade`}start(){this.refresh(),this.poll()}poll(){clearInterval(this.timer),this.timer=setInterval(()=>{this.refresh()},this.interval)}connectedCallback(){super.connectedCallback(),document.addEventListener(`visibilitychange`,this.handleVisibilityChange),this.hasUpdated&&this.start()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`visibilitychange`,this.handleVisibilityChange),clearInterval(this.timer),this.request?.abort()}updated(e){(e.has(`src`)||e.has(`interval`))&&this.start()}render(){return i`
			<p part="text" aria-live="polite" aria-atomic="true">
				${this.track?i`<svg
									xmlns="http://www.w3.org/2000/svg"
									width="10"
									height="10"
									viewBox="0 0 10 10"
									aria-hidden="true"
								>
									<rect
										x="0"
										y="0"
										rx="2"
										ry="1"
										width="2.5"
										height="10"
									/>
									<rect
										x="3.75"
										y="0"
										rx="2"
										ry="1"
										width="2.5"
										height="10"
									/>
									<rect
										x="7.5"
										y="0"
										rx="2"
										ry="1"
										width="2.5"
										height="10"
									/></svg
								><span
									>${this.label}
									<a
										href=${this.track.url}
										rel="nofollow noreferrer"
										>${this.track.artist} –
										${this.track.name}</a
									>.</span
								>`:t}
			</p>
		`}},u(`mg-now-playing`,f)})))()}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),s(),p(),{expect:m,spyOn:h,waitFor:g}=__STORYBOOK_MODULE_TEST__,_={name:`Who’s on First?`,artist:`Abbott and Costello`,url:`https://www.last.fm/music/Abbott+and+Costello`},v=e=>h(globalThis,`fetch`).mockClear().mockImplementation(async()=>{if(typeof e==`function`)return e();if(e===void 0)throw TypeError(`Failed to fetch`);return new Response(e)}),y=e=>{e?Object.defineProperty(document,"hidden",{configurable:!0,value:!0}):Reflect.deleteProperty(document,`hidden`),document.dispatchEvent(new Event(`visibilitychange`))},b=e=>o(e).querySelector(`p`),x={title:`Features/Now Playing`,component:`mg-now-playing`,args:{src:`https://api.marcgoertz.de/v1/now-playing.json`,interval:12e4,label:`Ich höre gerade`},beforeEach(){let e=v(JSON.stringify(_));return()=>{e.mockRestore(),Reflect.deleteProperty(document,`hidden`)}},render:({src:e,interval:t,label:n})=>i`
		<mg-now-playing
			src=${e}
			interval=${t}
			label=${n}
		></mg-now-playing>
	`},S={name:`Now playing`,async play({canvasElement:e}){let t=await l(e,`mg-now-playing`);await m(t).toBeInstanceOf(f),await m(fetch).toHaveBeenCalledWith(`https://api.marcgoertz.de/v1/now-playing.json`,m.objectContaining({headers:{accept:`application/json`}})),await g(async()=>m(b(t)).toHaveTextContent(`Ich höre gerade Abbott and Costello – Who’s on First?.`)),await m(b(t)).toHaveAttribute(`aria-live`,`polite`),await m(o(t).querySelector(`a`)).toHaveAttribute(`href`,_.url)}},C={name:`Now playing, nothing playing`,tags:[`test-only`],args:{interval:50},beforeEach(){v(``)},async play({canvasElement:e}){let t=await l(e,`mg-now-playing`);t.track=_,await t.updateComplete,await m(b(t)).toHaveTextContent(_.name),await g(async()=>m(t.track).toBeUndefined()),await t.updateComplete,await m(o(t).querySelector(`a`)).toBeNull(),await m(b(t).textContent.trim()).toBe(``)}},w={name:`Now playing, unexpected responses`,tags:[`test-only`],args:{interval:50},async play({canvasElement:e,step:t}){let n=await l(e,`mg-now-playing`);await g(async()=>m(n.track).toEqual(_)),await t(`clears the track on invalid JSON`,async()=>{v(`{`),await g(async()=>m(n.track).toBeUndefined())}),await t(`clears the track on JSON that isn’t a track`,async()=>{v(JSON.stringify(_)),await g(async()=>m(n.track).toEqual(_)),v(JSON.stringify({name:_.name})),await g(async()=>m(n.track).toBeUndefined())}),await t(`clears the track on a URL that isn’t a web URL`,async()=>{v(JSON.stringify(_)),await g(async()=>m(n.track).toEqual(_)),v(JSON.stringify({..._,url:`javascript:alert(1)`})),await g(async()=>m(n.track).toBeUndefined())})}},T={name:`Now playing, failed requests`,tags:[`test-only`],args:{interval:50},async play({canvasElement:e,step:t}){let n=await l(e,`mg-now-playing`);await g(async()=>m(n.track).toEqual(_)),await t(`keeps the track when the request fails`,async()=>{let e=v();await g(async()=>m(e).toHaveBeenCalled()),await m(n.track).toEqual(_)}),await t(`keeps the track on an error status`,async()=>{let e=v(async()=>new Response(``,{status:503}));await g(async()=>m(e).toHaveBeenCalled()),await m(n.track).toEqual(_)}),await t(`keeps the track when the body can’t be read`,async()=>{let e=v(async()=>{let e=new Response(``);return h(e,`text`).mockRejectedValue(TypeError(`Aborted`)),e});await g(async()=>m(e).toHaveBeenCalled()),await m(n.track).toEqual(_)})}},E={name:`Now playing, polling`,tags:[`test-only`],args:{interval:50},async play({canvasElement:e,step:t}){let n=await l(e,`mg-now-playing`);await t(`polls at the interval`,async()=>{await g(async()=>m(fetch).toHaveBeenCalledTimes(3))}),await t(`pauses while the page is hidden`,async()=>{y(!0);let e=v(JSON.stringify(_));await new Promise(e=>{setTimeout(e,150)}),await m(e).not.toHaveBeenCalled()}),await t(`catches up when visible again`,async()=>{y(!1),await m(fetch).toHaveBeenCalledOnce()}),await t(`skips the catch-up after a recent refresh`,async()=>{n.interval=6e4,await n.updateComplete;let e=v(JSON.stringify(_));y(!0),y(!1),await m(e).not.toHaveBeenCalled()}),await t(`skips a refresh while the page is hidden`,async()=>{Object.defineProperty(document,"hidden",{configurable:!0,value:!0});let e=v(JSON.stringify(_));n.src=`https://example.com/now-playing.json`,await n.updateComplete,await m(e).not.toHaveBeenCalled()})}},D={name:`Now playing, reconnected`,tags:[`test-only`],args:{interval:50},async play({canvasElement:e,step:t}){let n=await l(e,`mg-now-playing`),r=n.parentElement;await t(`stops polling when removed`,async()=>{n.remove();let e=v(JSON.stringify(_));await new Promise(e=>{setTimeout(e,150)}),await m(e).not.toHaveBeenCalled()}),await t(`resumes polling when added again`,async()=>{r.append(n),await m(fetch).toHaveBeenCalledOnce()})}},O=[`NowPlayingStory`,`NothingPlayingStory`,`UnexpectedResponseStory`,`FailedRequestStory`,`PollingStory`,`ReconnectStory`]})))()}k();export{T as FailedRequestStory,C as NothingPlayingStory,S as NowPlayingStory,E as PollingStory,D as ReconnectStory,w as UnexpectedResponseStory,O as __namedExportsOrder,x as default};