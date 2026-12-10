import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,f as n,n as r,p as i,r as a,s as o,u as s}from"./iframe-XO2BhMNy.js";import{a as c,i as l,n as u,r as d,t as f}from"./define-DxFb6Pp_.js";var p,m;function h(){return(h=e((()=>{r(),u(),p=e=>{try{let{name:t,artist:n,url:r}=JSON.parse(e);return typeof t==`string`&&typeof n==`string`&&typeof r==`string`&&RegExp(`^https?:\\/\\/`,`iv`).test(r)?{name:t,artist:n,url:r}:void 0}catch{return}},m=class extends a{static{this.properties={src:{type:String},interval:{type:Number},label:{type:String},track:{attribute:!1}}}static{this.styles=s`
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
	`}constructor(){super(),this.updatedAt=0,this.refresh=async()=>{if(document.hidden)return;this.request?.abort();let e=new AbortController;this.request=e,this.updatedAt=Date.now();let t=await fetch(this.src,{headers:{accept:`application/json`},signal:e.signal}).catch(()=>void 0),n=t?.ok?await t.text().catch(()=>void 0):void 0;n!==void 0&&(this.track=n===``?void 0:p(n))},this.handleVisibilityChange=()=>{document.hidden?clearInterval(this.timer):(Date.now()-this.updatedAt>=this.interval&&this.refresh(),this.poll())},this.src=`https://api.marcgoertz.de/v1/now-playing.json`,this.interval=12e4,this.label=`Ich höre gerade`}start(){this.refresh(),this.poll()}poll(){clearInterval(this.timer),this.timer=setInterval(()=>{this.refresh()},this.interval)}connectedCallback(){super.connectedCallback(),document.addEventListener(`visibilitychange`,this.handleVisibilityChange),this.hasUpdated&&this.start()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`visibilitychange`,this.handleVisibilityChange),clearInterval(this.timer),this.request?.abort()}updated(e){(e.has(`src`)||e.has(`interval`))&&this.start()}render(){return o`
			<p part="text" aria-live="polite" aria-atomic="true">
				${this.track?o`<svg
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
		`}},f(`mg-now-playing`,m)})))()}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),r(),l(),h(),i(),{expect:g,spyOn:_,waitFor:v}=__STORYBOOK_MODULE_TEST__,y={name:`Who’s on First?`,artist:`Abbott and Costello`,url:`https://www.last.fm/music/Abbott+and+Costello`},b=e=>_(globalThis,`fetch`).mockClear().mockImplementation(async()=>{if(typeof e==`function`)return e();if(e===void 0)throw TypeError(`Failed to fetch`);return new Response(e)}),x=e=>{e?Object.defineProperty(document,"hidden",{configurable:!0,value:!0}):Reflect.deleteProperty(document,`hidden`),document.dispatchEvent(new Event(`visibilitychange`))},S=e=>c(e).querySelector(`p`),C={title:`Features/Now Playing`,component:`mg-now-playing`,args:{src:`https://api.marcgoertz.de/v1/now-playing.json`,interval:12e4,label:`Ich höre gerade`},beforeEach(){let e=b(JSON.stringify(y));return()=>{e.mockRestore(),Reflect.deleteProperty(document,`hidden`)}},render:({src:e,interval:t,label:n})=>o`
		<mg-now-playing
			src=${e}
			interval=${t}
			label=${n}
		></mg-now-playing>
	`},w={name:`Now playing`,async play({canvasElement:e}){let t=await d(e,`mg-now-playing`);await g(t).toBeInstanceOf(m),await g(fetch).toHaveBeenCalledWith(`https://api.marcgoertz.de/v1/now-playing.json`,g.objectContaining({headers:{accept:`application/json`}})),await v(async()=>g(S(t)).toHaveTextContent(`Ich höre gerade Abbott and Costello – Who’s on First?.`)),await g(S(t)).toHaveAttribute(`aria-live`,`polite`),await g(c(t).querySelector(`a`)).toHaveAttribute(`href`,y.url)}},T={name:`Now playing, nothing playing`,tags:[`test-only`],args:{interval:50},beforeEach(){b(``)},async play({canvasElement:e}){let t=await d(e,`mg-now-playing`);t.track=y,await t.updateComplete,await g(S(t)).toHaveTextContent(y.name),await v(async()=>g(t.track).toBeUndefined()),await t.updateComplete,await g(c(t).querySelector(`a`)).toBeNull(),await g(S(t).textContent.trim()).toBe(``)}},E={name:`Now playing, unexpected responses`,tags:[`test-only`],args:{interval:50},async play({canvasElement:e,step:t}){let n=await d(e,`mg-now-playing`);await v(async()=>g(n.track).toEqual(y)),await t(`clears the track on invalid JSON`,async()=>{b(`{`),await v(async()=>g(n.track).toBeUndefined())}),await t(`clears the track on JSON that isn’t a track`,async()=>{b(JSON.stringify(y)),await v(async()=>g(n.track).toEqual(y)),b(JSON.stringify({name:y.name})),await v(async()=>g(n.track).toBeUndefined())}),await t(`clears the track on a URL that isn’t a web URL`,async()=>{b(JSON.stringify(y)),await v(async()=>g(n.track).toEqual(y)),b(JSON.stringify({...y,url:`javascript:alert(1)`})),await v(async()=>g(n.track).toBeUndefined())})}},D={name:`Now playing, failed requests`,tags:[`test-only`],args:{interval:50},async play({canvasElement:e,step:t}){let n=await d(e,`mg-now-playing`);await v(async()=>g(n.track).toEqual(y)),await t(`keeps the track when the request fails`,async()=>{let e=b();await v(async()=>g(e).toHaveBeenCalled()),await g(n.track).toEqual(y)}),await t(`keeps the track on an error status`,async()=>{let e=b(async()=>new Response(``,{status:503}));await v(async()=>g(e).toHaveBeenCalled()),await g(n.track).toEqual(y)}),await t(`keeps the track when the body can’t be read`,async()=>{let e=b(async()=>{let e=new Response(``);return _(e,`text`).mockRejectedValue(TypeError(`Aborted`)),e});await v(async()=>g(e).toHaveBeenCalled()),await g(n.track).toEqual(y)})}},O={name:`Now playing, polling`,tags:[`test-only`],args:{interval:50},async play({canvasElement:e,step:t}){let n=await d(e,`mg-now-playing`);await t(`polls at the interval`,async()=>{await v(async()=>g(fetch).toHaveBeenCalledTimes(3))}),await t(`pauses while the page is hidden`,async()=>{x(!0);let e=b(JSON.stringify(y));await new Promise(e=>{setTimeout(e,150)}),await g(e).not.toHaveBeenCalled()}),await t(`catches up when visible again`,async()=>{x(!1),await g(fetch).toHaveBeenCalledOnce()}),await t(`skips the catch-up after a recent refresh`,async()=>{n.interval=6e4,await n.updateComplete;let e=b(JSON.stringify(y));x(!0),x(!1),await g(e).not.toHaveBeenCalled()}),await t(`skips a refresh while the page is hidden`,async()=>{Object.defineProperty(document,"hidden",{configurable:!0,value:!0});let e=b(JSON.stringify(y));n.src=`https://example.com/now-playing.json`,await n.updateComplete,await g(e).not.toHaveBeenCalled()})}},k={name:`Now playing, reconnected`,tags:[`test-only`],args:{interval:50},async play({canvasElement:e,step:t}){let n=await d(e,`mg-now-playing`),r=n.parentElement;await t(`stops polling when removed`,async()=>{n.remove();let e=b(JSON.stringify(y));await new Promise(e=>{setTimeout(e,150)}),await g(e).not.toHaveBeenCalled()}),await t(`resumes polling when added again`,async()=>{r.append(n),await g(fetch).toHaveBeenCalledOnce()})}},A=[`NowPlayingStory`,`NothingPlayingStory`,`UnexpectedResponseStory`,`FailedRequestStory`,`PollingStory`,`ReconnectStory`]})))()}j();export{D as FailedRequestStory,T as NothingPlayingStory,w as NowPlayingStory,O as PollingStory,k as ReconnectStory,E as UnexpectedResponseStory,A as __namedExportsOrder,C as default};