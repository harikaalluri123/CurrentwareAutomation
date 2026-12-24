"use strict";(self.webpackChunkaem_maven_archetype=self.webpackChunkaem_maven_archetype||[]).push([[6595],{912(e,t,a){a.d(t,{default:()=>c});var n=a(6746);const c={selectors:{accordion:".enterprise-accordion"},initializeChange:e=>{e.find(".acc__element .title button").on("click",(e=>{e.preventDefault(),e.stopPropagation();const t=$(e.currentTarget).parents(".acc__element");t.hasClass("acc__element--active")?(t.removeClass("acc__element--active"),t.parents(".acc__sectionwrapper").removeClass("acc__element--visible"),t.find(".title button").attr("aria-expanded",!1)):(t.addClass("acc__element--active").removeClass("block--hidden"),t.parents(".acc__sectionwrapper").addClass("acc__element--visible"),t.find(".title button").attr("aria-expanded",!0))}))},setIds:e=>{e.find(".acc__element").each(((e,t)=>{const a=(0,n.n)(),c=$(t);c.find(".title button").attr("aria-controls",a),c.find(".acc__content").attr("id",a)}))},init:function(){$(this.selectors.accordion).each(((e,t)=>{this.setIds($(t)),this.initializeChange($(t))})),$(".enterprise-accordion .acc__mainwrapper").removeClass("visuallyhidden")}}},6746(e,t,a){a.d(t,{n:()=>n});const n=()=>"uuid"+"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(e){const t=16*Math.random()|0;return("x"===e?t:3&t|8).toString(16)}))}}]);

/*--------bnts start------------------*/
/*----------Pharamacy-curious codebase-----------------*/
    var glbTest;
    function initGlbTest() {
        if (glbTest) return;
        glbTest = true;
        let glbTestContent = setInterval(function () {
            try {
                const cvsEle = document.querySelectorAll(
                    "#content__main>.aem-Grid>div",
                );
                cvsEle.forEach(function (ele, index) {
                    ele.setAttribute("id", "bnts_running_id_" + index);
                });
                const heroBanner = document.querySelector("#bnts_running_id_1");
                const enterpriseQuicklinkCards = document.querySelector("#bnts_running_id_2");
                const imageTextComp = document.querySelector("#bnts_running_id_9");
                const videoEle = document.querySelector("#bnts_running_id_9");
                if (heroBanner && enterpriseQuicklinkCards && imageTextComp) {
                    glbTestZones(heroBanner, enterpriseQuicklinkCards, imageTextComp);
                }
                clearInterval(glbTestContent);
            } catch (e) {
                clearInterval(glbTestContent);
                console.error(e);
            }
        }, 100);
    }
    //Normal execution
    initGlbTest();
    function glbTestZones(heroBanner, targetEle, imageTextCompParam) {
        targetEle.after(imageTextCompParam);
        updateHeroTitle();
        updateEnterpriseQuickLinks();
        injectVideoComponent();
        updateimageTextBlock();
        update5050HerobannerBlock();
        updateCarouseCard();
        updateTabComponent();
        updateFooterNotes();
        initEnterpriseAccordion();
        videoInit();
        bntsScrollFocus();
        applyfooterJS();
    }
    function updateHeroTitle() {
        const heroTitle = document.querySelector("#bnts_running_id_0 .heropulsebanner--title h1");
        const heroText = document.querySelector("#bnts_running_id_0 .heropulsebanner--bodycopy p");
        if (heroTitle) {
            heroTitle.innerText = "A GLP-1 medication could be right for you";
        }
    }
    function updateEnterpriseQuickLinks() {
        const quickLinksTile1 = document.querySelector("#bnts_running_id_2 .cta__linkswrapper li:first-child");
        const quickLinksTile2 = document.querySelector("#bnts_running_id_2 .cta__linkswrapper li:nth-child(2)");
        const quickLinksTile3 = document.querySelector("#bnts_running_id_2 .cta__linkswrapper li:last-child");
        if (quickLinksTile1) {
            quickLinksTile1.innerHTML = `<a class="enpr__link--standalonecta cmp--ctalinks link--imgsvg" href="#bnts_running_id_5" data-modal="Please Select"
    data-linktype="Link Standalone CTA" target="_self" data-analytics-name="Learn about GLP-1 savings"
    data-iconposition="left"
    data-iconpath="/content/dam/enterprise/cvsretail/content/weight-loss/redesign/quick-link/icon-dollar.svg"
    data-linkvariant="default" data-ctahrefholder="#bnts_running_id_5" data-script-svg="true"><span
        class="image-icon svg--converted__cmp">
        <img width="50" alt="Cash icon to signify GLP-1 savings"
            src="/content/dam/enterprise/cvsretail/content/weight-loss/redesign/quick-link/icon-dollar.svg" />
    </span>Learn about GLP-1 savings<span class="image-icon svg--pulse__cmp position--right">
        <svg xmlns="http://www.w3.org/2000/svg" role="img" focusable="false" aria-hidden="true" width="7" height="13"
            viewBox="0 0 7 13" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd"
                d="M0.929922 -2.50903e-07L-7.77647e-05 0.92L5.14992 6.03L0.0399218 11.13L0.949922 12.04L6.45992 6.53C6.73992 6.25 6.73992 5.8 6.45992 5.53L0.929922 -2.50903e-07Z"
                fill="#262626"></path>
        </svg>
    </span></a>`;
        }
        if (quickLinksTile2) {
            quickLinksTile2.innerHTML = `<a class="enpr__link--standalonecta cmp--ctalinks link--imgsvg"
    href="https://www.cvs.com/scheduling/patient-lookup?lob=mc&flow=core&rfvMappingId=252&rfvId=8&icid=glp1_hub_control"
    data-modal="Please Select" data-linktype="Link Standalone CTA" target="_self"
    data-analytics-name="Book a $29 online consultation" data-iconposition="left"
    data-iconpath="/content/dam/enterprise/cvsretail/content/weight-loss/redesign/quick-link/icon-laptop-provider.svg"
    data-linkvariant="default"
    data-ctahrefholder="https://www.cvs.com/scheduling/patient-lookup?lob=mc&flow=core&rfvMappingId=252&rfvId=8&icid=glp1_hub_control"
    data-script-svg="true"><span class="image-icon svg--converted__cmp">
        <img width="50" alt="Icon of a virtual visit with a provider"
            src="/content/dam/enterprise/cvsretail/content/weight-loss/redesign/quick-link/icon-laptop-provider.svg" />
    </span>Book a $29 online consultation<span class="image-icon svg--pulse__cmp position--right">
        <svg xmlns="http://www.w3.org/2000/svg" role="img" focusable="false" aria-hidden="true" width="7" height="13"
            viewBox="0 0 7 13" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd"
                d="M0.929922 -2.50903e-07L-7.77647e-05 0.92L5.14992 6.03L0.0399218 11.13L0.949922 12.04L6.45992 6.53C6.73992 6.25 6.73992 5.8 6.45992 5.53L0.929922 -2.50903e-07Z"
                fill="#262626"></path>
        </svg>
    </span></a>`;
        }
        if (quickLinksTile3) {
            quickLinksTile3.innerHTML = `<a class="enpr__link--standalonecta cmp--ctalinks link--imgsvg" href="https://www.cvs.com/learn/health/weight-management" data-modal="Please Select"
    data-linktype="Link Standalone CTA" target="_self" data-analytics-name="Discover more about GLP-1s"
    data-iconposition="left"
    data-iconpath="/content/dam/enterprise/cvsretail/content/weight-loss/redesign/quick-link/icon-fork-knife-plate.svg"
    data-linkvariant="default" data-ctahrefholder="https://www.cvs.com/learn/health/weight-management" data-script-svg="true"><span
        class="image-icon svg--converted__cmp"><img width="50" alt="Icon of utensils and a plate with a pill on it"
            src="/content/dam/enterprise/cvsretail/content/weight-loss/redesign/quick-link/icon-fork-knife-plate.svg" /></span>Discover more
    about GLP-1s<span class="image-icon svg--pulse__cmp position--right">
        <svg xmlns="http://www.w3.org/2000/svg" role="img" focusable="false" aria-hidden="true" width="7" height="13"
            viewBox="0 0 7 13" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd"
                d="M0.929922 -2.50903e-07L-7.77647e-05 0.92L5.14992 6.03L0.0399218 11.13L0.949922 12.04L6.45992 6.53C6.73992 6.25 6.73992 5.8 6.45992 5.53L0.929922 -2.50903e-07Z"
                fill="#262626"></path>
        </svg>
    </span></a>`;
        }
    }
    function injectVideoComponent() {
        const targetEle = document.querySelector("#bnts_running_id_2");
        const videoComponentHTML = `<div class="textimageblock aem-GridColumn enterprise-textimageblock aem-GridColumn--default--12 bnts-video-component">
    <div class="textimageblock__component remove--shadow drop--margin__top drop--margin__bottom">
        <div class="textimageblock--mainwrapper">
            <div class="textimageblock--contentwrapper media--left" data-media-type="video"
                data-stylevariation="cardstyle" data-video-t-col="1" data-video-shape="horizontal">
                <div class="textblock right">
                    <div>
                        <div class="rte-component-wraper component--default">
                            <div class="rte-component-wraper ">
                                <h2><span class="style--gamma">CVS pharmacists answer your GLP-1 questions</span></h2>
                                <p><span class="style--lambda">Our pharmacists explain how GLP-1s work, common side
                                        effects, costs and
                                        the support available throughout your journey.</span></p>
                            </div>
                        </div>
                        <div class="component__cta">
                            <div class="cta__linkswrapper">
                            </div>
                        </div>
                    </div>
                </div>
                <div class="media--wrapper left">
                    <div class="media--wrapper--inner media--video__iframe">
                        <div class="media enterprise-media">
                            <div class="enpr--media" data-type="video">
                                <div class="video__container video--16-9 view--in__window"
                                    data-thumbnail-overlay="true">
                                    <div class="video__thumbnail--wrapper">
                                        <img class="video__thumbnail lazyloaded"
                                            data-lazysrc="/content/dam/enterprise/cvsretail/content/weight-loss/redesign/text-block/video-thumbnail-pharmacists.jpg"
                                            alt="CVS pharmacists smiling in the CVS Pharmacy, greeting new patients to answer their questions about how GLP-1s work"
                                            src="/content/dam/enterprise/cvsretail/content/weight-loss/redesign/text-block/video-thumbnail-pharmacists.jpg">
                                        <button class="video__thumbnail--playbutton" aria-label="play video">
                                            <svg role="img" focusable="false" aria-hidden="true" width="44" height="44"
                                                viewBox="0 0 44 44" fill="#262626" xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M22 0.500244C33.8741 0.500244 43.5 10.1261 43.5 22.0002C43.5 33.8744 33.8741 43.5002 22 43.5002C10.1259 43.5002 0.5 33.8744 0.5 22.0002C0.5 10.1261 10.1259 0.500244 22 0.500244Z">
                                                </path>
                                                <path
                                                    d="M22 0.500244C33.8741 0.500244 43.5 10.1261 43.5 22.0002C43.5 33.8744 33.8741 43.5002 22 43.5002C10.1259 43.5002 0.5 33.8744 0.5 22.0002C0.5 10.1261 10.1259 0.500244 22 0.500244Z">
                                                </path>
                                                <path
                                                    d="M17.68 33.2503C17.545 33.2503 17.395 33.2203 17.26 33.1603C16.885 32.9953 16.645 32.6353 16.645 32.2153V11.7853C16.645 11.3653 16.885 11.0053 17.26 10.8403C17.635 10.6753 18.055 10.7353 18.355 11.0203L29.74 21.2353C29.965 21.4303 30.085 21.7153 30.085 22.0153C30.085 22.3153 29.965 22.5853 29.74 22.7803L18.355 32.9953C18.16 33.1603 17.92 33.2503 17.68 33.2503Z"
                                                    fill="#ffffff"></path>
                                            </svg>
                                        </button>
                                    </div>
                                    <div id="content_section_textimageblock_video-media-media"
                                        class="media__content player--hidden">
                                        <iframe
                                            src="https://www.youtube.com/embed/VNT0HW9fIYQ?si=9ZGuo-KdR049g8Bd&amp;enablejsapi=1"
                                            title="The Biology Behind GLP-1 - Weight Loss, Hunger, Energy and What's Really Happening | CVS Pharmacy"
                                            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                                            allowfullscreen="" width="720" height="405" frameborder="0"></iframe>
                                    </div>
                                </div>
                                <div class="enterprise-accordion bnts-enterprise-accordion accordion__transcript"
                                    data-setvideostyle="video--16-9">
                                    <div class="acc__mainwrapper drop--margin__top drop--margin__bottom">
                                        <div class="acc__sectionwrapper">
                                            <div class="acc__elementwrapper">
                                                <div class="acc__element">
                                                    <div class="title style--lambda" data-tagreplaced="true">
                                                        <button aria-expanded="false"
                                                            aria-controls="uuid061feaa9-f2ca-48fa-96a4-8077e141e790">
                                                            <span>View transcript</span>
                                                        </button>
                                                    </div>
                                                    <div class="acc__content"
                                                        id="uuid061feaa9-f2ca-48fa-96a4-8077e141e790" tabindex="0">
                                                        <div class="acc__body">
                                                            <div class="rte-component-wraper ">
                                                                <p><span class="style--lambda">[On-screen text: On The
                                                                        Beat by CVS<sup>®</sup>. Confused
                                                                        about GLP-1s? You're not alone.]</span></p>
                                                                <p><span class="style--lambda">[On-screen text: What is
                                                                        a GLP-1?]</span></p>
                                                                <p><span class="style--lambda">[Amy Lynn, a CVS
                                                                        pharmacist of 14 years, stands behind
                                                                        the pharmacy counter.]</span></p>
                                                                <p><span class="style--lambda">Amy Lynn, speaking: GLP-1
                                                                        is a substance in your body
                                                                        that occurs naturally.</span></p>
                                                                <p><span class="style--lambda">[On-screen text: GLP-1
                                                                        stands for glucagon-like
                                                                        peptide-1]</span></p>
                                                                <p><span class="style--lambda">It stands for
                                                                        glucagon-like peptide-1.</span></p>
                                                                <p><span class="style--lambda">[Cut to Alexandra, a CVS
                                                                        Pharmacist, 8 years.]</span></p>
                                                                <p><span class="style--lambda">Alexandra, speaking: For
                                                                        diabetes, we’ve definitely seen
                                                                        the benefit that it can have in controlling
                                                                        blood sugar and your A1C. And we use it
                                                                        for weight loss, too.</span></p>
                                                                <p><span class="style--lambda">[On-screen text: How do
                                                                        GLP-1s work?]</span></p>
                                                                <p><span class="style--lambda">Amy Lynn, speaking: The
                                                                        way that this medication works is
                                                                        it simulates this peptide in the body.</span>
                                                                </p>
                                                                <p><span class="style--lambda">[On-screen text: GLP-1
                                                                        medications can curb hunger &amp;
                                                                        make you feel full longer]</span></p>
                                                                <p><span class="style--lambda">Amy Lynn, speaking:
                                                                        People will feel less hungry because
                                                                        their stomach takes a little bit longer to
                                                                        empty. So you feel full longer, and you
                                                                        eat less food as a result.</span></p>
                                                                <p><span class="style--lambda">[On-screen text: Are
                                                                        GLP-1s the same as
                                                                        Ozempic<sup>®</sup>?]</span></p>
                                                                <p><span class="style--lambda">[Cut to Tony, a CVS
                                                                        Pharmacist, 11 years and Victoria, a
                                                                        CVS Pharmacist, 9 years.]</span></p>
                                                                <p><span class="style--lambda">Tony, speaking: GLP-1
                                                                        refers to a naturally occurring
                                                                        compound in the body that lowers blood
                                                                        sugar.</span></p>
                                                                <p><span class="style--lambda">[On-screen text: Ozempic
                                                                        is a medication that mimics the
                                                                        GLP compound to lower blood sugar]</span></p>
                                                                <p><span class="style--lambda">Tony, speaking: Ozempic
                                                                        is a medication that mimics or
                                                                        acts like the GLP compound in the body to lower
                                                                        blood sugar.</span></p>
                                                                <p><span class="style--lambda">Victoria, speaking: And
                                                                        they were originally designed to
                                                                        help patients with Type 2 diabetes.</span></p>
                                                                <p><span class="style--lambda">[On-screen text: Do I
                                                                        still need to eat well and exercise
                                                                        on a GLP-1?]</span></p>
                                                                <p><span class="style--lambda">Tony, speaking: GLP-1s
                                                                        are a great addition to healthy
                                                                        lifestyle modifications—</span></p>
                                                                <p><span class="style--lambda">[Cut to a woman
                                                                        exercising and pan sautéing
                                                                        vegetables.]</span></p>
                                                                <p><span class="style--lambda">Tony, speaking: —things
                                                                        like exercise, healthy
                                                                        diets.</span></p>
                                                                <p><span class="style--lambda">Victoria, speaking:
                                                                        There's nothing that replaces
                                                                        those.</span></p>
                                                                <p><span class="style--lambda">[Cut to Alex.]</span></p>
                                                                <p><span class="style--lambda">Alex, speaking: Eating
                                                                        better, moving more, calories in,
                                                                        calories out. That's what's actually going to
                                                                        help us with weight loss.</span></p>
                                                                <p><span class="style--lambda">[On-screen text: Are
                                                                        GLP-1s effective? Are there side
                                                                        effects for GLP-1s?]</span></p>
                                                                <p><span class="style--lambda">[Cut to Tony]</span></p>
                                                                <p><span class="style--lambda">Tony, speaking: GLP-1s
                                                                        are incredibly prevalent and
                                                                        growing increasingly more so because they are so
                                                                        effective—</span></p>
                                                                <p><span class="style--lambda">[On-screen text: GLP-1
                                                                        medications are most effective
                                                                        with diet and exercise modifications]</span></p>
                                                                <p><span class="style--lambda">[Cut to people cooking
                                                                        together and riding
                                                                        bicycles.]</span></p>
                                                                <p><span class="style--lambda">Tony, speaking:
                                                                        —especially when combined with diet and
                                                                        exercise modifications.</span></p>
                                                                <p><span class="style--lambda">[Cut to Amy Lynn.]</span>
                                                                </p>
                                                                <p><span class="style--lambda">Amy Lynn, speaking:
                                                                        Patients who are starting them just
                                                                        need to be aware that they may have some GI side
                                                                        effects including nausea, vomiting,
                                                                        constipation or diarrhea.</span></p>
                                                                <p><span class="style--lambda">[On-screen text: Can
                                                                        CVS<sup>®</sup> help me manage the
                                                                        cost of GLP-1s?]</span></p>
                                                                <p><span class="style--lambda">[Cut to Alex.]</span></p>
                                                                <p><span class="style--lambda">Alex, speaking: We can
                                                                        also help navigate the costs
                                                                        associated with a GLP-1 as well. It can be
                                                                        really hard when working with some of
                                                                        those third-party companies if they accept
                                                                        insurance or not.</span></p>
                                                                <p><span class="style--lambda">[Cut to pharmacists
                                                                        looking at a screen.]</span></p>
                                                                <p><span class="style--lambda">Alex, speaking: We work
                                                                        with your insurance we work with
                                                                        manufacturer savings cards and discount programs
                                                                        as well.</span></p>
                                                                <p><span class="style--lambda">[On-screen text: Can CVS
                                                                        help me with my GLP-1
                                                                        journey?]</span></p>
                                                                <p><span class="style--lambda">[Cut to Tony and
                                                                        Victoria.]</span></p>
                                                                <p><span class="style--lambda">Tony, speaking: GLP-1s
                                                                        can really augment or support and
                                                                        add on, additional weight loss on top of those
                                                                        healthy lifestyle changes such as
                                                                        diet and exercise.</span></p>
                                                                <p><span class="style--lambda">[Cut to Alex.]</span></p>
                                                                <p><span class="style--lambda">Alex, speaking: And we
                                                                        can help make
                                                                        recommendations.</span></p>
                                                                <p><span class="style--lambda">[On-screen text: We can
                                                                        make other recommendations to
                                                                        help with your weight-loss journey, too.]</span>
                                                                </p>
                                                                <p><span class="style--lambda">[Cut to a woman checking
                                                                        out at pharmacy
                                                                        register.]</span></p>
                                                                <p><span class="style--lambda">Alex, speaking: We sell a
                                                                        lot of unique products at CVS.
                                                                        Different protein supplements, healthy
                                                                        alternatives.</span></p>
                                                                <p><span class="style--lambda">[Cut to Amy Lynn.]</span>
                                                                </p>
                                                                <p><span class="style--lambda">Amy Lynn, speaking: Our
                                                                        stores also carry many things to
                                                                        help patients that might want to start working
                                                                        out as well, such as yoga mats, free
                                                                        weights, and smart scales so they can track
                                                                        their weight-loss journey from start to
                                                                        finish.</span></p>
                                                                <p><span class="style--lambda">[On-screen text: How else
                                                                        can CVS help me with my
                                                                        weight-loss journey?]</span></p>
                                                                <p><span class="style--lambda">[Cut to Amy Lynn.]</span>
                                                                </p>
                                                                <p><span class="style--lambda">Amy Lynn, speaking: It is
                                                                        so important for patients to
                                                                        understand that their pharmacist is there for
                                                                        them to answer any questions that they
                                                                        may have.</span></p>
                                                                <p><span class="style--lambda">Pharmacists are a staple
                                                                        in the community. We are the
                                                                        most accessible health care provider. So as a
                                                                        patient is starting their weight-loss
                                                                        journey—</span></p>
                                                                <p><span class="style--lambda">[Cut to a pharmacist
                                                                        helping a couple, and a man at
                                                                        checkout talking to a woman who has completed
                                                                        checking out.]</span></p>
                                                                <p><span class="style--lambda">Amy Lynn, speaking:
                                                                        —we're there to answer their
                                                                        questions all along the way.</span></p>
                                                                <p><span class="style--lambda">[On-screen text:
                                                                        Questions? Your CVS pharmacist is ready
                                                                        to help.]</span></p>
                                                                <p><span class="style--lambda">Amy Lynn, speaking: We're
                                                                        there to make sure that they
                                                                        feel comfortable administering the medication,
                                                                        they're knowledgeable about the side
                                                                        effects and help to support them with each step
                                                                        of their way in their weight-loss
                                                                        journey.</span></p>
                                                                <p><span class="style--lambda">[Cut to Victoria.]</span>
                                                                </p>
                                                                <p><span class="style--lambda">Victoria, speaking: If
                                                                        you enjoyed watching your CVS
                                                                        pharmacist on screen, like and subscribe.</span>
                                                                </p>
                                                                <p>&nbsp;</p>
                                                            </div>
                                                        </div>
                                                        <div class="content_wrapper nested--aemGrid">
                                                            <div class="aem-Grid aem-Grid--12 aem-Grid--default--12 ">
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="acc__comp--ctalinks">
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>`;
        targetEle.insertAdjacentHTML("afterend", videoComponentHTML);
    }
    function updateimageTextBlock() {
        const targetEle = document.querySelector('#bnts_running_id_9');
        targetEle.innerHTML = `<div class="textimageblock__component drop--margin__top drop--margin__bottom">
  <div class="textimageblock--mainwrapper">
    <div class="textimageblock--contentwrapper media--right" data-media-type="image" data-stylevariation="cardstyle">
      <div class="media--wrapper right">
        <div class="media--wrapper--inner media--image">
          <div class="media">
            <img class="lazyloaded"
              data-lazysrc="/content/dam/enterprise/cvsretail/content/weight-loss/redesign/text-block/glp-pen-collage.jpg"
              alt="Adult reads on a phone and smiles while holding a bag of groceries outside."
              src="/content/dam/enterprise/cvsretail/content/weight-loss/redesign/text-block/glp-pen-collage.jpg">
          </div>
        </div>
      </div>
      <div class="textblock right">
        <div>
          <div class="rte-component-wraper component--default">
            <div class="rte-component-wraper ">
              <h2><span class="style--gamma">GLP-1 side effects and how to help manage them</span></h2>
              <p><span class="style--lambda">Explore common and other possible side effects of GLP-1 medications and how they may be addressed.</span></p>
            </div>
          </div>
          <div class="component__cta">
            <div class="cta__linkswrapper">
              <a class="enpr__link--standalonecta cmp--ctalinks "
                href="https://www.cvs.com/learn/health/weight-management/glp-1-side-effects-and-management?icid=glp1-lp-wz-glp1-side-effects"
                data-modal="Please Select" data-linktype="Link Standalone CTA" target="_self"
                data-analytics-name="Learn more about GLP-1s" data-iconposition="right" data-linkvariant="emphasized"
                data-ctahrefholder="https://www.cvs.com/learn/health/weight-management/glp-1-side-effects-and-management?icid=glp1-lp-wz-glp1-side-effects">Learn about GLP-1 side effects<span class="image-icon svg--pulse__cmp position--right">
                  <svg xmlns="http://www.w3.org/2000/svg" role="img" focusable="false" aria-hidden="true" width="7"
                    height="13" viewBox="0 0 7 13" fill="none">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                      d="M0.929922 -2.50903e-07L-7.77647e-05 0.92L5.14992 6.03L0.0399218 11.13L0.949922 12.04L6.45992 6.53C6.73992 6.25 6.73992 5.8 6.45992 5.53L0.929922 -2.50903e-07Z"
                      fill="#262626"></path>
                  </svg>
                </span></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`;
    }
    function update5050HerobannerBlock() {
        const targetEle = document.querySelector('#bnts_running_id_3');
        const ctaEle = targetEle.querySelector('a.enpr__link--cta');
        const footerNoteCta = targetEle.querySelector('.heropulsebanner--bodycopy a#asterisk4');
        if (ctaEle) {
            ctaEle.setAttribute('href', 'https://www.cvs.com/scheduling/location-entry?lob=mc&flow=core&rfvMappingId=252&rfvId=8&entryFlow=mcService');
        }
        if (footerNoteCta) {
            footerNoteCta.setAttribute('id', 'bnts-asterisk3');
            footerNoteCta.setAttribute('href', '#bnts-disc3');
        }
    }
    function updateCarouseCard() {
        const targetTitleEle = document.querySelector('#bnts_running_id_5');
        const titleHTML = `<div class="rte-component-wraper ">
    <h2><span class="style--gamma">GLP-1 medications may be more affordable than you think</span></h2>
    <p><span class="style--lambda">If you have a prescription for GLP-1 medication, we can help you navigate the most
            affordable pricing for you.<a class="enpr__link--inline"
                href="/learn/health/weight-management/glp-1-insurance-cost-guide"
                data-linktype="Link Inline" data-linkvariant="default" data-category="relative"
                data-analytics-name="Learn more about affordability">Learn more about affordability</a>.</span></p>
</div>`;
        targetTitleEle.innerHTML = titleHTML;
        const footerNoteCta = document.querySelector('#asterisk5');
        if (footerNoteCta) {
            footerNoteCta.setAttribute('id', 'bnts-asterisk4');
            footerNoteCta.setAttribute('href', '#bnts-disc4');
        }
    }
    function updateTabComponent() {
        const targetEle = document.querySelector('#bnts_running_id_11');
        const tab1Desc = targetEle.querySelector('.tabs--contentsection .tab--content:first-child');
        const tab2Desc = targetEle.querySelector('.tabs--contentsection .tab--content:nth-child(2)');
        const tab3Desc = targetEle.querySelector('.tabs--contentsection .tab--content:last-child');
        if (tab1Desc) {
            const textArea = tab1Desc.querySelector('.textblock .rte-component-wraper p');
            textArea.innerHTML = `<span class="style--lambda">CVS® pharmacists are here to help fill prescriptions and answer questions about your GLP-1 treatment — from managing medications to understanding side effects and navigating affordability.</span>`;
        }
        if (tab2Desc) {
            const textArea = tab2Desc.querySelector('.textblock .rte-component-wraper p');
            textArea.innerHTML = `<span class="style--lambda">Access 24/7 online weight-loss care starting at only <a data-analytics-name="$29.*" data-category="internal" id="asterisk1" data-linkvariant="default" data-linktype="Link Inline" href="#disc1" class="enpr__link--inline">$29.*</a> Check your GLP-1 eligibility with a licensed provider virtually and find out if a GLP-1 <a data-analytics-name="prescription is right for you.*" data-category="internal" id="bnts-asterisk3" data-linkvariant="default" data-linktype="Link Inline" href="#bnts-disc3" class="enpr__link--inline">prescription is right for you.*</a></span>`;
        }
        if (tab3Desc) {
            const textArea = tab3Desc.querySelector('.textblock .rte-component-wraper p');
            textArea.innerHTML = `<span class="style--lambda">Find <a class="enpr__link--inline" href="#bnts-disc5" data-linktype="Link Inline" data-linkvariant="default" id="bnts-asterisk5" data-category="internal" data-analytics-name="products*">products you may need along your journey,*</a> from snacks and supplements to hydration, digestive support and more.</span>`;
        }
    }
    function updateFooterNotes() {
        const disc7 = document.querySelector(".footnote--list #disc3");
        if (disc7) {
            disc7.insertAdjacentHTML(
                "afterend",
                `<li id="bnts-disc5">
                <div class="footnotesectiondisc8 text">
                <div class="rte-component-wraper">
                <p><span class="style--mu">*FOR FIND PRODUCTS YOU MAY NEED ALONG YOUR JOURNEY: Talk to your health care provider if you have questions about GLP-1 medication and before starting any side effect support products. Consult your health care provider before taking any vitamins or supplements. These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure or prevent any disease.</span></p>
                </div>
                </div>
                <a href="#bnts-asterisk5" class="link__footnote" aria-label="Back to content for footnote">
                <img class="footnote--icon lazyloaded" data-lazysrc="/content/dam/enterprise/cvs-healthspire/life-sciences/images/icons/cvshs-ls-arrow-up-blue.svg" alt="Up arrow" src="/content/dam/enterprise/cvs-healthspire/life-sciences/images/icons/cvshs-ls-arrow-up-blue.svg">
                </a>
                </li>`,
            );
        }
        if (disc7) {
            disc7.insertAdjacentHTML(
                "afterend",
                `<li id="bnts-disc4">
            <div class="footnotesectiondisc7 text">
            <div class="rte-component-wraper">
            <p><span class="style--mu">*FOR $50 PER MONTH AFTER APPROVAL: Terms and conditions apply. $50 payment does not count toward Medicare deductible or out-of-pocket limit and does not reflect cash price at CVS®. Only applies to select GLP-1 medications. Check eligibility and coverage requirements at <a target="_blank" class="enpr__link--inline inserted--newtabspan" href="https://www.medicare.gov/coverage/weight-loss-drugs" data-linktype="Link Inline" data-linkvariant="default" data-category="relative" data-analytics-name="https://www.medicare.gov/coverage/weight-loss-drugs" rel="noopener noreferrer">https://www.medicare.gov/coverage/weight-loss-drugs<span class="image-icon svg--newtab position--right"><svg xmlns="http://www.w3.org/2000/svg" role="img" focusable="false" aria-label=" Opens in a new window" width="16" height="16" viewBox="0 0 16 16" fill-rule="evenodd"><path d="M13.37,13.88c0,.57-.46,1.03-1.03,1.03H2.02c-.57,0-1.03-.46-1.03-1.03V4.09c0-.57,.46-1.03,1.03-1.03h6.19v1.03H2.02V13.87H12.33v-5.66h1.03v5.67Z" fill="#262626"></path> <path d="M14.9,7.18h-1.03V2.76l-5.83,5.82-.73-.72L13.13,2.03h-4.42V.99h5.16c.57,0,1.03,.46,1.03,1.03V7.18Z" fill="#262626" fill-rule="evenodd"></path></svg></span></a>.</span></p>
            </div>
            </div>
            <a href="#bnts-asterisk4" class="link__footnote" aria-label="Back to content for footnote">
            <img class="footnote--icon lazyloaded" data-lazysrc="/content/dam/enterprise/cvs-healthspire/life-sciences/images/icons/cvshs-ls-arrow-up-blue.svg" alt="Up arrow" src="/content/dam/enterprise/cvs-healthspire/life-sciences/images/icons/cvshs-ls-arrow-up-blue.svg">
            </a>
            </li>`,
            );
        }
        if (disc7) {
            disc7.insertAdjacentHTML(
                "afterend",
                `<li id="bnts-disc3">
            <div class="footnotesectiondisc6 text">
            <div class="rte-component-wraper">
            <p><span class="style--mu">*FOR PRESCRIPTION IS RIGHT FOR YOU: MinuteClinic® providers can prescribe GLP-1 agonists to patients who meet clinical eligibility criteria. GLP-1 supplies are not guaranteed to be available at a patient's pharmacy of choice and the medication may not be covered by insurance. GLP-1 prescribing may not be available in all states. Compounded GLP-1 and controlled substance medications for weight loss are not prescribed at MinuteClinic (includes phentermine, among others).</span></p>
            </div>
            </div>
            <a href="#bnts-asterisk3" class="link__footnote" aria-label="Back to content for footnote">
            <img class="footnote--icon lazyloaded" data-lazysrc="/content/dam/enterprise/cvs-healthspire/life-sciences/images/icons/cvshs-ls-arrow-up-blue.svg" alt="Up arrow" src="/content/dam/enterprise/cvs-healthspire/life-sciences/images/icons/cvshs-ls-arrow-up-blue.svg">
            </a>
            </li>`,
            );
        }
        if (disc7) {
            disc7.insertAdjacentHTML(
                "afterend",
                `<li id="bnts-disc2">
            <div class="footnotesectiondisc5 text">
            <div class="rte-component-wraper">
            <p><span class="style--mu">*FOR WHAT TO EXPECT ALONG THE WAY: Information provided does not cover all information relevant to the use of GLP-1 medications. For questions about GLP-1 medications, speak with a health care provider. GLP-1 prescriptions are based on medical evaluation and are not appropriate for all patients. GLP-1 medications may cause serious side effects. Consult the pharmaceutical packaging for each GLP-1 medication for a complete list of drug side effects, warnings, safety information, interactions and additional information. Insurance coverage for GLP-1 medications varies widely by plan, and some GLP-1 medications may not be covered by insurance.</span></p>
            </div>
            </div>
            <a href="#bnts-asterisk2" class="link__footnote" aria-label="Back to content for footnote">
            <img class="footnote--icon lazyloaded" data-lazysrc="/content/dam/enterprise/cvs-healthspire/life-sciences/images/icons/cvshs-ls-arrow-up-blue.svg" alt="Up arrow" src="/content/dam/enterprise/cvs-healthspire/life-sciences/images/icons/cvshs-ls-arrow-up-blue.svg">
            </a>
            </li>`,
            );
        }
        if (disc7) {
            disc7.insertAdjacentHTML(
                "afterend",
                `<li id="bnts-disc1">
            <div class="footnotesectiondisc3 text">
            <div class="rte-component-wraper">
            <p><span class="style--mu">*FOR CVS® PHARMACISTS ANSWER YOUR GLP-1 QUESTIONS VIDEO: Recorded on 3/10/2026. Information provided is based on FDA-approved prescribing information and publicly available information. This does not constitute medical advice. Please speak with your provider to determine if any medication is right for you.</span></p>
            </div>
            </div>
            <a href="#bnts-asterisk1" class="link__footnote" aria-label="Back to content for footnote">
            <img class="footnote--icon lazyloaded" data-lazysrc="/content/dam/enterprise/cvs-healthspire/life-sciences/images/icons/cvshs-ls-arrow-up-blue.svg" alt="Up arrow" src="/content/dam/enterprise/cvs-healthspire/life-sciences/images/icons/cvshs-ls-arrow-up-blue.svg">
            </a>
            </li>`,
            );
        }
    }
    function initEnterpriseAccordion() {
        function generateUUID() {
            return "uuid" + "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
                const r = Math.random() * 16 | 0;
                return (c === "x" ? r : (r & 0x3 | 0x8)).toString(16);
            });
        }
        const accordions = document.querySelectorAll(".bnts-enterprise-accordion");
        accordions.forEach(function (accordion) {
            const elements = accordion.querySelectorAll(".acc__element");
            elements.forEach(function (element) {
                const id = generateUUID();
                const button = element.querySelector(".title button");
                const content = element.querySelector(".acc__content");
                if (button) {
                    button.setAttribute("aria-controls", id);
                }
                if (content) {
                    content.setAttribute("id", id);
                }
            });
            const buttons = accordion.querySelectorAll(".acc__element .title button");
            buttons.forEach(function (button) {
                button.addEventListener("click", function (event) {
                    event.preventDefault();
                    event.stopPropagation();
                    const element = event.currentTarget.closest(".acc__element");
                    const wrapper = element.closest(".acc__sectionwrapper");
                    if (element.classList.contains("acc__element--active")) {
                        element.classList.remove("acc__element--active");
                        if (wrapper) {
                            wrapper.classList.remove("acc__element--visible");
                        }
                        button.setAttribute("aria-expanded", "false");
                    } else {
                        element.classList.add("acc__element--active");
                        element.classList.remove("block--hidden");
                        if (wrapper) {
                            wrapper.classList.add("acc__element--visible");
                        }
                        button.setAttribute("aria-expanded", "true");
                    }
                });
            });
        });
        document.querySelectorAll(".bnts-enterprise-accordion .acc__mainwrapper").forEach(function (wrapper) {
            wrapper.classList.remove("visuallyhidden");
        });
    }
    function videoInit() {
        const EnterpriseMedia = {
            generateUUID() {
                alert("dddd");
                return "uuid" + "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
                    const r = (Math.random() * 16) | 0;
                    return (c === "x" ? r : (r & 3) | 8).toString(16);
                });
            },
            replaceTag(el, tagName) {
                const replacement = document.createElement(tagName);
                for (const attr of el.attributes) {
                    replacement.setAttribute(attr.name, attr.value);
                    replacement.setAttribute("data-tagreplaced", "true");
                }
                while (el.hasChildNodes()) {
                    replacement.appendChild(el.firstChild);
                }
                el.replaceWith(replacement);
                return replacement;
            },
            adjustAccordionForMediaComp(module) {
                const wrapper = module.querySelector(".accordion__transcript .acc__mainwrapper, .accordion__caption .acc__mainwrapper");
                if (!wrapper) return;
                wrapper.classList.add("drop--margin__top", "drop--margin__bottom");
                wrapper.classList.remove("removestyle--card");
                const title = wrapper.querySelector(".title");
                const content = wrapper.querySelector(".acc__content");
                this.replaceTag(title, "div");
                content.setAttribute("tabindex", "0");
                if (module.querySelector(".acc__element--active")) {
                    module.querySelector(".acc__sectionwrapper").classList.add("acc__element--visible");
                }
            },
            identifyIframeAssetType(media) {
                const src = media.iframeElement() && (media.iframeElement().getAttribute("src") || media.iframeElement().getAttribute("data-src"));
                if (src && src.includes("youtube")) {
                    this.enableYTvideoApi(media.iframeElement(), src);
                    return "youtube";
                }
                return "unknown";
            },
            enableYTvideoApi(iframe, src) {
                if (!src.includes("enablejsapi=1")) {
                    const sep = src.includes("?") ? "&" : "?";
                    const attr = iframe.src ? "src" : "data-src";
                    iframe.setAttribute(attr, `${src}${sep}enablejsapi=1`);
                }
            },
            clickToPlayVideo(media) {
                media.videoThumbnail.button && media.videoThumbnail.button.addEventListener("click", () => {
                    media.videoMedia.click();
                });
                media.videoMedia && media.videoMedia.addEventListener("click", () => {
                    media.videoThumbnail.wrapper && media.videoThumbnail.wrapper.classList.add("block--hidden");
                    media.videoThumbnail.image && media.videoThumbnail.image.classList.add("block--hidden");
                    media.videoThumbnail.button && media.videoThumbnail.button.classList.add("block--hidden");
                    media.videoMedia.classList.replace("player--hidden", "player--visible");
                    if (media.type === "youtube") media.postYoutubeMessage("playVideo");
                });
            },
            pauseVideoOnScroll(media) {
                new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting && media.type === "youtube") {
                            media.postYoutubeMessage("pauseVideo");
                        }
                    });
                }).observe(media.videoContainer);
            },
            createUniqueIDForTranscript(module) {
                const button = module.querySelector(".video__thumbnail--playbutton");
                const heading = module.querySelector(".acc__comp--heading");
                if (button !== null && heading !== null) {
                    const id = this.generateUUID();
                    heading.firstElementChild.setAttribute("id", id);
                    button.setAttribute("aria-describedby", id);
                }
            },
            createBasicMediaConfig(module) {
                const media = {
                    module: module,
                    videoContainer: module.querySelector(".video__container"),
                    videoThumbnail: {
                        wrapper: module.querySelector(".video__thumbnail--wrapper"),
                        image: module.querySelector("img.video__thumbnail"),
                        button: module.querySelector(".video__thumbnail--playbutton")
                    },
                    videoMedia: module.querySelector(".media__content"),
                    iframeElement: () => module.querySelector("iframe")
                };
                media.type = this.identifyIframeAssetType(media);
                if (media.type === "youtube") {
                    media.ytIframeReady = false;
                    media.iframeElement().addEventListener("load", () => {
                        media.ytIframeReady = true;
                    });
                    media.postYoutubeMessage = function (command) {
                        if (!media.ytIframeReady) return;
                        const payload = { event: "command", func: command };
                        media.iframeElement().contentWindow.postMessage(JSON.stringify(payload), "https://www.youtube.com");
                    };
                }
                return media;
            },
            init(module) {
                const mediaEl = module.classList.contains("enterprise-media") ? module : module.querySelector(".enterprise-media");
                if (!mediaEl) {
                    console.error("Injected video: .enterprise-media not found");
                    return;
                }
                const media = this.createBasicMediaConfig(mediaEl);
                if (!media.videoContainer) {
                    console.error("Injected video: .video__container not found");
                    return;
                }
                this.createUniqueIDForTranscript(mediaEl);
                this.adjustAccordionForMediaComp(mediaEl);
                this.clickToPlayVideo(media);
                this.pauseVideoOnScroll(media);
                mediaEl.querySelectorAll(".enpr--media").forEach((el) => el.classList.remove("visuallyhidden"));
            }
        };
        $(document).ready(function () {
            var videoElements = document.querySelectorAll('.media.enterprise-media');
            videoElements.forEach(function (ele) {
                EnterpriseMedia.init(ele);
            });
        });
    }
    function bntsScrollFocus() {
        $(
            'a[href*="#"]:not([href="#"]):not(.link__footnote--ref):not(.link__footnote)',
        ).on("click", function (e) {
            const clickedLink = e.currentTarget;
            // Find target element from hash
            const target = $(clickedLink.hash).length
                ? $(clickedLink.hash)
                : $('a[name="' + clickedLink.hash.substring(1) + '"]');
            // Header offset
            let offset = 0; // originally n.A.adjustContentHeight()
            if (target.hasClass("separator--anchor")) {
                e.preventDefault();
                const nextSection = target.parents(".enterprise-separator").next();
                const focusElement =
                    nextSection.find(":header").length > 0
                        ? nextSection.find(":header").first()
                        : nextSection;
                // Mobile adjustment
                if (
                    window.matchMedia("(max-width: 1023px)").matches &&
                    target.prev().data("vs-m") <= 16
                ) {
                    offset += 16;
                }
                $("html, body")
                    .stop()
                    .animate({
                        scrollTop: focusElement.offset().top - offset,
                    });
                focusElement.attr("tabindex", "-1").focus();
            } else {
                $("html, body")
                    .stop()
                    .animate({
                        scrollTop: target.offset().top - offset,
                    });
                target.attr("tabindex", "-1").focus();
            }
        });
    }
    function applyfooterJS() {
        var EnterpriseFootnote = {
            selectors: {
                footnote: ".enpr--footnote",
            },
            scrollTo: function (target) {
                const megamenu = $(".enpr__megamenu");
                let menuHeight = 0;
                if (megamenu.length > 0) {
                    menuHeight = megamenu.outerHeight();
                }
                try {
                    const offset = 16;
                    $("html, body").animate(
                        {
                            scrollTop: $(target).offset().top - menuHeight - offset,
                        },
                        500,
                    );
                    $(target).parent().next().focus();
                } catch (e) { }
            },
            initFootnoteJump: function ($, state) {
                $("a.link__footnote--ref").on("click", (event) => {
                    event.preventDefault();
                    const hash = event.currentTarget.hash;
                    this.scrollTo(hash);
                    $(".footnote--list li")
                        .removeClass("target--background")
                        .removeAttr("tabindex");
                    $(hash).addClass("target--background").attr("tabindex", "0").focus();
                });
                state.backToContentLink.on("click", (event) => {
                    event.preventDefault();
                    const hash = event.currentTarget.hash;
                    this.scrollTo(hash);
                    $(".footnote--list li")
                        .removeClass("target--background")
                        .removeAttr("tabindex");
                    $(hash).focus();
                });
            },
            checkFragments: function ($, state) {
                state.m.parents(".experiencefragment").addClass("with-footnotes");
            },
            initialize: function (module) {
                const $module = $(module);
                const state = {
                    m: $module,
                    w: $(window),
                    win: window,
                    footnoteList: $module.find("ul.footnote--list"),
                    backToContentLink: $module.find("a.link__footnote"),
                    backToContentImg: $module.find("img.footnote--icon"),
                };
                state.backToContentLink.get().forEach((link) => {
                    if (link.hash === "") {
                        $(link).remove();
                    }
                });
                this.initFootnoteJump($, state);
                this.checkFragments($, state);
            },
            init: function () {
                var self = this;
                $(this.selectors.footnote).each(function () {
                    self.initialize(this);
                });
                $(document).ready(function () {
                    if ($(".with-footnotes").length >= 1) {
                        $(".with-footnotes:not(:last-child)").css("margin-bottom", "0");
                        $(".with-footnotes:last-child").removeAttr("style");
                    }
                    $("a.link__footnote--ref").on("click", function (event) {
                        event.preventDefault();
                        const clickedRefs = document.querySelectorAll(
                            "a.link__footnote--ref.fn--clicked",
                        );
                        const clickedLinks = document.querySelectorAll(
                            "a.link__footnote.fn--clicked",
                        );
                        for (let i = 0; i < clickedRefs.length; i++) {
                            const originalId = $(clickedRefs[i])
                                .attr("id")
                                .split("_clicked")[0];
                            $(clickedRefs[i]).attr("id", originalId);
                            $(clickedRefs[i]).removeClass("fn--clicked");
                        }
                        for (let i = 0; i < clickedLinks.length; i++) {
                            const originalHash = clickedLinks[i].hash.split("_clicked")[0];
                            $(clickedLinks[i]).attr("href", originalHash);
                            $(clickedLinks[i]).removeClass("fn--clicked");
                        }
                        const clicked = $(event.currentTarget);
                        const id = clicked[0].id;
                        const hash = clicked[0].hash;
                        clicked.addClass("fn--clicked").attr("id", id + "_clicked");
                        const target = $(hash);
                        const link = target.find("a.link__footnote");
                        const linkHash = link[0].hash;
                        link.addClass("fn--clicked");
                        link[0].setAttribute("href", linkHash + "_clicked");
                    });
                    $(".enpr--footnote").removeClass("visuallyhidden");
                });
            },
        };
        // Auto initialize (TargetJS safe)
        $(document).ready(function () {
            EnterpriseFootnote.init();
        });
    }
    window.addEventListener("resize", () => {
        bntsScrollFocus();
    });
    console.log(
        `%c bntsTestGrouping_100_value: ${user.bntsTestGrouping_100}`,
        "font-weight: bold; color: #e74c3c; font-size: 40px;",
    );
