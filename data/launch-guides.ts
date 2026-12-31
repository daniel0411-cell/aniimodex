import { getCoDevGuide } from './december-guides';
import {
  getS2FeaturedAniimoGuide,
  getS2WhisperwakeGuide,
  getS2AbilityTreeChipsGuide,
} from '@/data/december-s2-content';
import { applySeasonTransition } from './season-transition';
import { getHandbookBlocks } from './handbook-orb-guidance';
import { getAccessGuide } from './access-guides';
import { getPartTwoGuide } from '@/data/part-two-guides';
import { getAllAniimos } from '@/lib/aniimo';
import { getOfficialAniimoDetail } from '@/data/aniimo-details';
import { sourceById } from '@/data/sources';

export type LaunchGuideBlock =
  { t: 'p' | 'h' | 'li' | 'quote' | 'history'; c: string } | { t: 'link'; c: string; href: string } | { t: 'prismanaSchedule' | 'sparklingDecision' | 'eventDeadlines' } | {t:'seasonLookup';kind:'egg'|'rank'|'home'} | { t: 'table'; head: string[]; rows: string[][] };

export type LaunchGuide = {
  title: string;
  subtitle: string;
  tag: string;
  lead: string;
  body: LaunchGuideBlock[];
};

const commonWatchlist = getAllAniimos().map((entry) => {
  const detail = getOfficialAniimoDetail(entry.number)!;
  return { entry, detail, coverage: [detail.habitats.length, detail.mobility.length, detail.traits.length, detail.skills.length, detail.morphologyList.length, detail.evolutionPublished ? 1 : 0].filter(Boolean).length };
}).sort((a, b) => b.coverage - a.coverage || Number(a.entry.officialNumber) - Number(b.entry.officialNumber)).slice(0, 12)
  .map(({ entry, detail }) => [`#${entry.officialNumber}`, entry.enName, [...detail.mobility.map((ability) => ability.name), ...detail.habitats].join(' / ')]);

const english: Record<string, LaunchGuide> = {
  'aniimo-language-controller-support': controllerGuide('en'),
  'aniimo-crossplay-cross-save': {
    title: 'Aniimo Crossplay & Cross-Save: Current Status',
    subtitle:
      'Aniimo supports cross-platform multiplayer, but exact PC, PS5, Xbox and mobile pairings and cross-save rules are not fully documented.',
    tag: 'Cross-platform',
    lead: 'Yes, Aniimo lists cross-platform multiplayer. No, a complete official cross-save policy is not published. The official website links PC, PS5, Xbox, Epic and mobile routes, but Steam does not document every platform pairing or whether saves, purchases and progression move between platforms.',
    body: [
      { t: 'h', c: 'Current platform and crossplay status' },
      {
        t: 'table',
        head: ['Platform', 'Current status', 'Crossplay / account status'],
        rows: [
          [
            'PC launcher and Steam',
            'Available from official routes',
            'Cross-platform multiplayer listed; exact pairings not documented',
          ],
          [
            'PlayStation 5',
            'Official store route listed',
            'Specific pairing and cross-save status not documented',
          ],
          [
            'Xbox Series X|S',
            'Official store route listed',
            'Specific pairing and cross-save status not documented',
          ],
          [
            'iOS and Android',
            'Official mobile download route listed',
            'Specific pairing and cross-save status not documented',
          ],
          [
            'Nintendo Switch and Switch 2',
            'Not announced by the official sources checked',
            'No crossplay or account policy announced',
          ],
        ],
      },
      { t: 'h', c: 'Is Aniimo cross-platform?' },
      {
        t: 'p',
        c: 'Yes. Steam lists cross-platform multiplayer as an Aniimo feature. The listing does not document every supported platform pairing or activity.',
      },
      { t: 'h', c: 'Is Aniimo crossplay?' },
      {
        t: 'p',
        c: 'Yes. Aniimo uses the same officially listed cross-platform multiplayer feature. It confirms the feature exists, not that every PC, PS5, Xbox and mobile combination is currently supported for every activity.',
      },
      { t: 'h', c: 'Which platform combinations are confirmed?' },
      {
        t: 'table',
        head: ['Combination', 'Verified status'],
        rows: [
          [
            'PC with other platforms',
            'Cross-platform multiplayer listed; exact pairings not documented',
          ],
          ['PS5 with Xbox', 'Not specifically documented'],
          ['PC or console with mobile', 'Not specifically documented'],
          ['Shared saves and progression', 'Not confirmed'],
          ['Purchases and paid currency transfer', 'Not confirmed'],
        ],
      },
      { t: 'h', c: 'Does Aniimo have cross-save?' },
      {
        t: 'p',
        c: 'No complete official cross-save or cross-progression policy is available in the sources used here. Crossplay allows players on different platforms to play together; it does not automatically transfer saves, achievements, purchases or premium currency.',
      },
      { t: 'h', c: 'Does progress transfer between PC, PS5, Xbox and mobile?' },
      {
        t: 'p',
        c: 'No complete official transfer matrix is published in the registered sources. Do not assume that saves, paid currency, achievements or rewards move between stores simply because multiplayer is cross-platform.',
      },
      { t: 'h', c: 'What should players do now?' },
      {
        t: 'p',
        c: 'Use one primary platform until Pawprint Studio publishes account-linking details. Verify any linking prompt inside the official game or support documentation before moving progress or making purchases.',
      },
      { t: 'h', c: 'What if Steam, PSN or Xbox is linked to the wrong UID?' },
      {
        t: 'p',
        c: 'The official Dev Dispatch gives a support route: Customer Support > Quick Support Links > Account Issues > Steam Relink (PSN/Xbox). The ticket needs the platform ID, current UID and linked email, the UID to unlink, and the platform linked to that UID. This recovery route does not confirm cross-save.',
      },
      {
        t: 'quote',
        c: 'Last official-source check: October 4, 2026. Status labels describe the linked official routes, not a promise that every country, account or device can access the same store listing.',
      },
    ],
  },
  'aniimo-progress-account-safety': {
    title: 'Aniimo Progress & Account Safety: What to Do Before You Switch Devices',
    subtitle:
      'A source-checked checklist for missing progress, device changes, reward claims and account recovery without assuming cross-save exists.',
    tag: 'Account safety',
    lead: 'Aniimo has official reports about lost progress, reward claims and switching from PC to mobile, while a complete cross-save and account-transfer policy is still not published. Preserve evidence and verify the exact account, server and character before changing devices, reinstalling or making another purchase.',
    body: [
      ...accountFaqBlocks('en'),
      { t: 'h', c: 'What should I do if Aniimo progress looks missing?' },
      {
        t: 'p',
        c: 'Do not create over the existing character, unlink an account, reinstall repeatedly or make a replacement purchase first. Record the platform, region, server, character name, approximate last successful login, game version and any error. Keep platform receipts and screenshots, then use the official support route for account-specific recovery.',
      },
      { t: 'h', c: 'Which official recovery case matches me?' },
      {
        t: 'table',
        head: ['Situation', 'Official next step'],
        rows: [
          [
            'You created a new character after progress disappeared',
            'Use the account-choice survey sent to the registered email; official support stated a 72-hour processing target after submission',
          ],
          [
            'You did not create a new character',
            'The official post says the original progress should already be restored; contact support if it is still missing',
          ],
          [
            'The character appears on another region',
            'Switch back to the server region originally used before treating the progress as deleted',
          ],
          [
            'No survey, reply or restored progress',
            'Send UID, login email, log file and server region to official support',
          ],
        ],
      },
      { t: 'h', c: 'Before switching from PC, console or mobile' },
      {
        t: 'table',
        head: ['Check', 'Why it matters'],
        rows: [
          [
            'Account identity',
            'Use the same official account and confirm the sign-in prompt before proceeding',
          ],
          [
            'Region and server',
            'A different region or server can make a character appear absent without proving deletion',
          ],
          [
            'Character selection',
            'Confirm the expected character before starting new-game or tutorial flows',
          ],
          [
            'Current client version',
            'Update through the official launcher or storefront before diagnosing a sync issue',
          ],
          [
            'Purchase records',
            'Keep the storefront receipt; do not repeat a purchase while its delivery state is unclear',
          ],
        ],
      },
      { t: 'h', c: 'Does Aniimo officially confirm cross-save?' },
      {
        t: 'p',
        c: 'No complete official cross-save, cross-progression or paid-currency transfer matrix is registered for this site. Cross-platform multiplayer does not prove that saves, rewards, achievements or purchases move between PC, console and mobile.',
      },
      { t: 'h', c: 'What is officially documented for a PC-to-mobile reward problem?' },
      {
        t: 'p',
        c: 'The September 23 official update says that players unable to claim a Link Without Borders reward after logging in on PC and then immediately on mobile should log in again once. This is a reward-claim workaround, not confirmation of universal cross-save or account transfer.',
      },
      { t: 'h', c: 'What if I am disconnected or see a black or red screen?' },
      {
        t: 'p',
        c: 'Official patch notes acknowledge frequent disconnects and reconnections, plus black-screen and red-screen reports. For a black screen, update the graphics driver, try switching between DX11 and DX12, and disable DLSS and Frame Generation on the login screen. For a red screen, the official temporary workaround is to set graphics quality to Performance mode. These steps address display and connection reports, not missing-account recovery.',
      },
      { t: 'h', c: 'What should a useful support report include?' },
      {
        t: 'li',
        c: 'Platform, storefront account, region, server, character name and game version',
      },
      {
        t: 'li',
        c: 'The time the problem began, exact error text and steps that reproduce it',
      },
      {
        t: 'li',
        c: 'Screenshots or video, plus original purchase receipts when a reward or purchase is involved',
      },
      { t: 'h', c: 'How do I request an official Steam, PSN or Xbox relink?' },
      {
        t: 'p',
        c: 'Dev Dispatch Vol. 1 directs players to Customer Support > Quick Support Links > Account Issues > Steam Relink (PSN/Xbox). Include the platform ID, current UID and linked email, the UID to unlink, and the platform linked to that UID. Do not self-unlink or overwrite the character while the ticket is pending.',
      },
      {
        t: 'quote',
        c: 'Historical recovery and relink notices checked October 4, 2026; the launch FAQ was rechecked October 11. These dates apply to the named sources, not live recovery outcomes or a guarantee that a particular action restores progress.',
      },
    ],
  },
  'aniimo-egg-heist': {
    title: 'Aniimo Egg Heist Guide: Chaos Mode, Drops & Shadow Sparkling Odds',
    subtitle:
      'Official Egg Heist rules, three-player PVEVP, Chaos access, September 30 fixes and the published Shadow Sparkling probability.',
    tag: 'Egg Heist',
    lead: 'Egg Heist is a three-player real-time PVEVP activity. Official sources confirm the team format, Chaos Mode access, Sparkling odds and several September 30 fixes, but they still do not publish a complete map rotation, exact drop-rate table or universally best route.',
    body: [
      { t: 'h', c: 'Current official Egg Heist status' },
      {
        t: 'table',
        head: ['Topic', 'Official status'],
        rows: [
          ['Team format', 'Three-player real-time PVEVP'],
          ['Chaos Mode', 'Requires Elite Egg Seeker Tier IV and a Chaos Ticket'],
          [
            'Chaos rewards',
            'Higher chances for Prismana eggs and glazed-quality collectibles; exact rates not published',
          ],
          [
            'September 30 patch',
            'Erlath added; missing Sanctum entrance and Stellarys control-immunity issues fixed',
          ],
          [
            'Stellarys Starine',
            'Drop rate increased on Chaos difficulty; exact before/after rates not published',
          ],
        ],
      },
      { t: 'h', c: 'What is special about an Egg Heist egg?' },
      {
        t: 'table',
        head: ['Sparkling Cube target', 'Normal', 'Dazzling', 'Shadow'],
        rows: [
          ['Egg Heist egg', '99%', '0%', '1%'],
          ['Egg not from Egg Heist', '99%', '1%', '0%'],
        ],
      },
      {
        t: 'p',
        c: 'The official probability disclosure covers Sparkling style outcomes after using the listed item. It does not guarantee a particular Aniimo hatch, prove that Shadow changes stats, or publish Alpha Egg odds.',
      },
      { t: 'h', c: 'What should I verify before a run?' },
      {
        t: 'li',
        c: 'Confirm the live activity screen, difficulty, ticket requirement and current reward preview.',
      },
      {
        t: 'li',
        c: 'Make sure all three players use a compatible client version and server region.',
      },
      {
        t: 'li',
        c: 'Treat community maps as navigation aids, not proof of every live map rotation or reward rate.',
      },
      { t: 'li', c: 'Record version, difficulty and sample size before making a drop-rate claim.' },
      { t: 'h', c: 'What remains unverified?' },
      {
        t: 'p',
        c: 'AniimoDex does not publish a fastest route, guaranteed Alpha Egg, exact collectible rate, fixed map rotation, best team or universal match strategy without a current official rule or reproducible versioned test.',
      },
      {
        t: 'quote',
        c: 'Last official-source check: October 4, 2026. Official facts and community route discussions are kept separate.',
      },
    ],
  },
  'aniimo-rv-homeland-guide': {
    title: 'Aniimo RV & Homeland Guide: Building, Production and Known Issues',
    subtitle:
      'A source-checked overview of Aniimo Home and RV features, version 1.1 controls and confirmed mobile model fixes.',
    tag: 'RV & Home',
    lead: 'Aniimo includes Home gameplay and RV progression, but official public sources do not yet publish a complete level-by-level production table or optimal building order. This guide records confirmed features and separates them from current community issue reports.',
    body: [
      { t: 'h', c: 'What is officially confirmed about Home and RV?' },
      {
        t: 'table',
        head: ['Feature', 'Verified status'],
        rows: [
          [
            'Home gameplay',
            'Listed by the official website as part of launch benefits and progression',
          ],
          ['Home shortcut', 'Version 1.1 added a shortcut in the Home interface'],
          ['Controller navigation', 'Version 1.1 improved Home controller navigation'],
          ['Building placement', 'Version 1.1 improved build-snapping display'],
          ['Missing mobile Home models', 'Official September 30 patch marks the model issue fixed'],
        ],
      },
      { t: 'h', c: 'What is not yet verified?' },
      {
        t: 'table',
        head: ['Player question', 'AniimoDex status'],
        rows: [
          ['Best RV level-up order', 'No official complete table registered'],
          ['Best production building priority', 'Not published as an official recommendation'],
          ['Exact roof and layout limits', 'No complete public specification registered'],
          [
            'Disappearing production or decorations',
            'Community issue reports only unless an official notice confirms the case',
          ],
          [
            'Priority queue per building',
            'Community feature request, not a current confirmed feature',
          ],
        ],
      },
      { t: 'h', c: 'Safe troubleshooting for a Home display problem' },
      {
        t: 'li',
        c: 'Update through the official launcher or storefront and record the current client version.',
      },
      { t: 'li', c: 'Leave and re-enter Home before rebuilding or deleting any structure.' },
      {
        t: 'li',
        c: 'Capture the RV level, platform, server, layout and missing object in screenshots or video.',
      },
      {
        t: 'li',
        c: 'Do not spend replacement currency until official support confirms whether the object is missing or only not rendered.',
      },
      {
        t: 'quote',
        c: 'Last official-source check: October 4, 2026. A full progression and production table will be added only from official rules or a documented current-version test.',
      },
    ],
  },
  'aniimo-holo-battle-interlink': {
    title: 'Aniimo Holo-Battle Interlink Guide: Schedule, Teams & Star Rewards',
    subtitle:
      'Official 1.1 rules for Holo-Battle Interlink: its weekly window, Trailblazer I requirement, routes, team options and reward structure.',
    tag: 'Weekly mode',
    lead: 'Holo-Battle Interlink is a recurring combat activity introduced in Aniimo 1.1. The official announcement confirms its weekly availability, entry requirement, three-route structure, four-player team option and star-based rewards, but does not publish a best team, route tier list or complete reward values.',
    body: [
      { t: 'h', c: 'When is Holo-Battle Interlink open?' },
      {
        t: 'table',
        head: ['Item', 'Official status'],
        rows: [
          ['Schedule', 'Every Thursday 04:00 to Monday 03:59 (UTC+8)'],
          ['Unlock requirement', 'Reach Trailblazer I'],
          ['Team options', 'Form a four-player team or match with AI teammates'],
          ['Routes per cycle', 'Three distinct routes'],
          ['Replay availability', 'Each route can be replayed freely'],
        ],
      },
      { t: 'h', c: 'What is the Holo-Battle Interlink mode?' },
      {
        t: 'p',
        c: 'The official description calls it a Battle Art simulation of Alpha encounters based on historical high-threat Aniimos. Each route has its own Alpha encounters and environmental mechanics. Before a battle, players choose their Aniimo lineup and buff effects; in four-player co-op, the Team Leader selects the buffs.',
      },
      { t: 'h', c: 'How do Star Rank rewards work?' },
      {
        t: 'p',
        c: 'The game records the highest Star Rank for each of the three routes independently. Milestone rewards unlock from the combined Star total across all three routes. Helping other players improve their Star Ranks also grants Support Rewards. Both Star Rank Rewards and Support Rewards reset weekly.',
      },
      { t: 'h', c: 'What is not officially published yet?' },
      {
        t: 'table',
        head: ['Topic', 'Status on AniimoDex'],
        rows: [
          ['Best team or build', 'Not published without documented live testing'],
          ['Route rankings or damage thresholds', 'Not published in the official announcement'],
          [
            'Exact milestone and Support Reward values',
            'Not published in the official announcement',
          ],
          ['Current cycle Alpha list', 'Check the live in-game cycle; no static list is assumed'],
        ],
      },
      { t: 'h', c: 'What should I check before joining?' },
      { t: 'li', c: 'Confirm Trailblazer I is unlocked and the UTC+8 weekly window is open' },
      {
        t: 'li',
        c: 'Choose a route and review the displayed environmental mechanics in the current cycle',
      },
      { t: 'li', c: 'In co-op, agree on the Team Leader buff selection before starting' },
      { t: 'li', c: 'Record your highest Star Rank in each route before the weekly reset' },
      {
        t: 'quote',
        c: 'Last official-source check: September 28, 2026. Times use UTC+8. This page will add live-cycle details only when an official notice or reproducible current-version record is available.',
      },
    ],
  },
  'aniimo-prismana-event-tracker': {
    title: 'Aniimo Prismana Event Tracker: Melloblum & Waleetle Schedule',
    subtitle:
      'Official 1.1 Prismana Form event windows, regions and unlock requirement, with clear status labels and UTC+8 times.',
    tag: 'Limited events',
    lead: 'October 13 schedule status: the announced Melloblum and Waleetle windows have both ended; Waleetle ended October 12 at 03:59 (UTC+8). No replacement event has been verified here. Historical source checks are dated below; use the current in-game notice for live availability.',
    body: [
      { t: 'h', c: 'Official Prismana schedule checked October 11' },
      {
        t: 'table',
        head: [
          'Event window (UTC+8)',
          'Region',
          'Officially named Prismana Form Aniimo',
          'Entry requirement',
        ],
        rows: [
          [
            'Ended: Sep 28 04:00 - Oct 5 03:59',
            'Rosetower Woods',
            'Prismana Form Melloblum',
            'Reach Student II',
          ],
          [
            'Ended: Oct 5 04:00 - Oct 12 03:59',
            'Berylline Vale',
            'Prismana Form Waleetle',
            'Reach Student II',
          ],
        ],
      },
      { t: 'h', c: 'What is Vein Abundance?' },
      {
        t: 'p',
        c: 'The official 1.1 announcement says special Prismana Form Aniimos appear in designated regions for a limited time, drawn by surges in Vein energy. It names the windows, regions and featured Aniimos above, but does not publish a map coordinate, encounter frequency or guaranteed catch outcome.',
      },
      { t: 'h', c: 'Other announced activity windows' },
      {
        t: 'table',
        head: ['Activity', 'Official window (UTC+8)', 'Requirement / status at October 11 check'],
        rows: [
          [
            'Journey Chronicles',
            'Oct 1 04:00 - Oct 29 03:59',
            'Student I; cumulative login rewards during the announced window',
          ],
          [
            'Irisalis Legendary Journey',
            'Sep 25 10:00 - Dec 10 07:59',
            'Student I; weekly-limited Iris Petals',
          ],
          ['Glamour Star', 'Sep 25 04:00 - Oct 2 03:59', 'Ended'],
          [
            'Aniimo Discovery',
            'Sep 25 04:00 - Oct 9 03:59',
            'Ended; unused free search charges did not accumulate',
          ],
        ],
      },
      { t: 'h', c: 'How should I use this tracker?' },
      {
        t: 'li',
        c: 'Check that the current UTC+8 time falls within the listed event window',
      },
      { t: 'li', c: 'Reach Student II before travelling to the listed region' },
      { t: 'li', c: 'Use the current in-game event notice for any live map marker or rule change' },
      {
        t: 'li',
        c: 'Treat community spawn routes and rate claims as unconfirmed unless they can be reproduced',
      },
      { t: 'h', c: 'How is this different from Prismana and Sparkling styles?' },
      {
        t: 'p',
        c: 'This page tracks a limited event that names Prismana Form Aniimos. Prismana morphology and Sparkling styles are separate systems in AniimoDex data; an event appearance does not establish a Sparkling result, a stat change or a guaranteed capture.',
      },
      { t: 'h', c: 'What happens after an event window ends?' },
      {
        t: 'p',
        c: 'After the listed deadline, treat that window as ended even if this static page has not been refreshed. The schedule is a dated official record, not live monitoring. A later event requires a new verified official announcement; this page does not establish permanent availability of its featured Aniimo.',
      },
      {
        t: 'quote',
        c: 'Last official-source check: October 11, 2026. All times use UTC+8 and come from the September 23 version 1.1 announcement. This is a schedule snapshot, not a live server or event check; use the published deadline and current in-game notice.',
      },
    ],
  },
  'aniimo-pre-registration': {
    title: 'Aniimo Pre-Registration Ended: Reward Eligibility',
    subtitle:
      'Aniimo is live and pre-registration has ended. Check the published launch rewards, account eligibility limits and official download routes.',
    tag: 'Launch rewards',
    lead: 'Aniimo has launched, and its official site still displays global-launch rewards and completed pre-registration milestones. That display does not establish a universal claim deadline, account entitlement or regional availability, so use the official game and storefront for your own account.',
    body: [
      { t: 'h', c: 'Is pre-registration still open?' },
      {
        t: 'p',
        c: 'Aniimo is already live. New players should use the official download or store pages rather than treat pre-registration as the route to access the game. The official website still presents launch rewards and milestone rewards, but it does not publish one universal post-launch eligibility or claim deadline.',
      },
      { t: 'h', c: 'What rewards are still visible on the official site?' },
      {
        t: 'p',
        c: 'The official website currently shows four completed global pre-registration milestones and launch-reward categories such as a selected rare Shiny Aniimo, capture items, a limited Aniimo egg, milestone items and four free outfits. The site also says in-game events control the specific content, so these labels do not guarantee delivery to every account.',
      },
      { t: 'h', c: 'How do I check pre-registration reward eligibility?' },
      {
        t: 'li',
        c: 'Open the same official platform account used during pre-registration or wishlisting',
      },
      {
        t: 'li',
        c: 'Check the in-game mail, event or rewards interface after completing any required opening steps',
      },
      {
        t: 'li',
        c: 'Read the current official campaign terms for region, platform and claim-window restrictions',
      },
      { t: 'h', c: 'Are rewards guaranteed for every player?' },
      {
        t: 'p',
        c: 'No universal entitlement is confirmed by the sources registered for this page. Do not rely on third-party reward lists or codes unless the official campaign terms match your account, region and platform.',
      },
      { t: 'h', c: 'Where should new players download Aniimo?' },
      {
        t: 'p',
        c: 'Use the official Aniimo website or its linked Steam, PlayStation, Xbox, App Store, Google Play and Epic storefronts. Avoid third-party APK and launcher downloads.',
      },
      {
        t: 'quote',
        c: 'Last official-source check: September 29, 2026. Rewards and availability can vary by game version, region, platform and account; only the current official in-game notice or campaign terms can confirm a claim.',
      },
    ],
  },
  'aniimo-mobile': {
    title: 'Aniimo Mobile Download: iOS & Android Status',
    subtitle:
      'Aniimo is live on mobile. Check official iOS and Android store routes, device availability and the still-unconfirmed cross-save policy.',
    tag: 'Mobile',
    lead: 'Aniimo officially launched globally on mobile after the September 23 version 1.1 update. Use the official App Store or Google Play listing for your country and device, because a global launch announcement does not guarantee identical storefront buttons or compatibility everywhere.',
    body: [
      { t: 'h', c: 'Is Aniimo available on mobile now?' },
      {
        t: 'p',
        c: 'Yes. The official version 1.1 announcement says Aniimo launched globally on mobile platforms after the September 23 maintenance. The China App Store and US Google Play listings were also directly available when checked.',
      },
      { t: 'h', c: 'Mobile status at a glance' },
      {
        t: 'table',
        head: ['Item', 'Verified status'],
        rows: [
          [
            'Global mobile launch',
            'Officially announced for September 23 after version 1.1 maintenance',
          ],
          ['iPhone and iPad', 'China App Store listing verified; check your local storefront'],
          [
            'Android',
            'US Google Play Install action verified; check your local account and device',
          ],
          [
            'In-game mail',
            'Compensation is scheduled for delivery through in-game mail; check its current in-game status',
          ],
          ['Cross-save and progression', 'No complete official policy in the registered sources'],
        ],
      },
      { t: 'h', c: 'Why might the download button still be missing?' },
      {
        t: 'p',
        c: 'Store rollout, country, account region, age settings and device compatibility can still affect what you see. Open the official listing with the account and device you intend to use; do not install a third-party APK or modified client.',
      },
      { t: 'h', c: 'What are the verified iOS requirements?' },
      {
        t: 'p',
        c: 'The China App Store listing shows iOS 15.0 or later, a 3.7 GB listing size and support for iPhone and iPad. Those listing details do not prove every device will deliver the same performance.',
      },
      { t: 'h', c: 'Does mobile share progress with PC and console?' },
      {
        t: 'p',
        c: 'The registered official sources still do not publish a complete cross-save, cross-progression, purchase or paid-currency transfer policy. Treat community reports as unconfirmed until an official account policy is available.',
      },
      { t: 'h', c: 'What has the developer said about mobile lag and overheating?' },
      {
        t: 'p',
        c: 'Dev Dispatch Vol. 1 says a dedicated team is working on mobile lag and overheating. The announcement does not publish an ETA, supported-device list or measured performance result, so this is an acknowledged workstream rather than a verified fix.',
      },
      { t: 'link', href: sourceById.get('aniimo-steam-dev-dispatch-1-2026-10-01')!.url, c: 'Read the October 1 developer Q&A on mobile performance' },
      {
        t: 'quote',
        c: 'Historical mobile and relink notices checked October 4, 2026; the September 23 launch notice was rechecked October 11. Storefront and device availability must still be checked locally.',
      },
    ],
  },
  'aniimo-dev-dispatch-roadmap': {
    title: 'Aniimo Dev Dispatch: Irisalis Potential, Sparkling Hue & Account Linking',
    subtitle:
      'Official answers on Sparkling Hue switching, Irisalis Potential, Legendary Aniipods, mobile performance and Steam, PSN or Xbox relinking.',
    tag: 'Developer update',
    lead: 'Aniimo Dev Dispatch Vol. 1 addresses several heavily reported player problems. These are official announced changes and support procedures, but the notice does not prove that every planned gameplay change is already active in the current client.',
    body: [
      ...roadmapChecksBlocks('en'),
      { t: 'h', c: 'October 1 plans and later announcement status' },
      {
        t: 'table',
        head: ['Topic', 'What the developer announced', 'Current evidence boundary'],
        rows: [
          [
            'Sparkling Hues',
            'Players will be able to switch among unlocked Hues, including the original Prismana Hue',
            'October 29 announcement now lists Hue Swap for Credits; unlocks remain individual-specific.',
          ],
          [
            'Irisalis Potential',
            'Future Irisalis Potential will use fixed values',
            'Planned; current-client status not independently verified',
          ],
          [
            'Existing Irisalis compensation',
            'Potential above the fixed values will convert to Starcryst Essence',
            'Exact conversion rules and amounts not published',
          ],
          [
            'Legendary Aniipods',
            'Planned to work on an existing Sparkling Aniimo, replace its original Aniipod and grant the exclusive effect',
            'October 29 announcement now lists replacement; Acquired Potential unchanged; Irisalis, Helion and Lunara excluded.',
          ],
          [
            'Mobile performance',
            'A dedicated team is working on lag and overheating',
            'No ETA, device list or measured result published',
          ],
          [
            'Customer support',
            'Team, system and process improvements are underway',
            'No response-time guarantee published',
          ],
        ],
      },
      { t: 'h', c: 'What fixed Potential is planned for Irisalis?' },
      {
        t: 'table',
        head: ['Stat', 'Announced value'],
        rows: [
          ['ATK', '10'],
          ['REGEN', '10'],
          ['HP', '5'],
          ['BREAK', '5'],
          ['M.DEF', '5'],
          ['P.DEF', '5'],
        ],
      },
      {
        t: 'p',
        c: 'The developer says existing Potential above these values will be converted into Starcryst Essence. Do not estimate the amount: the announcement says detailed rules will follow.',
      },
      { t: 'h', c: 'How do I request a Steam, PSN or Xbox relink?' },
      {
        t: 'p',
        c: 'Use Customer Support > Quick Support Links > Account Issues > Steam Relink (PSN/Xbox). The ticket should include your platform ID, current UID and linked email, the UID that must be unlinked, and the platform linked to that UID.',
      },
      {
        t: 'li',
        c: 'For a wrong UID or missing progress, do not use unlink as a trial recovery step, overwrite the character or create replacement progress. See the November 5 Steam/Epic entry above for intentional unlink.',
      },
      {
        t: 'li',
        c: 'Keep screenshots and platform receipts until support confirms the account action.',
      },
      {
        t: 'li',
        c: 'A relink route does not prove universal cross-save, purchase transfer or currency transfer.',
      },
      {
        t: 'quote',
        c: 'October 1 Dev Dispatch checked October 4, 2026; the October 29 update announcement was checked November 1. Later announcement rules above are distinguished from unresolved plans. No live-client implementation or compensation delivery was tested.',
      },
    ],
  },
  'aniimo-face-data-import': {
    title: 'Aniimo Face Data Import: Current Verification and Safety Guide',
    subtitle:
      'What is currently verified about Aniimo face-data imports, plus a safe checklist while official instructions remain unavailable.',
    tag: 'Character creator',
    lead: 'Players are searching for an Aniimo face-data import workflow, but the official sources registered by AniimoDex do not yet document a transferable code, file path or cross-platform import process. This page separates that search demand from verified instructions.',
    body: [
      { t: 'h', c: 'Can you import face data in Aniimo?' },
      {
        t: 'p',
        c: 'AniimoDex cannot yet confirm a complete official import workflow. No transferable face code, local file location or supported platform matrix is documented in the official sources used for this page.',
      },
      { t: 'h', c: 'What should you check in the game?' },
      {
        t: 'li',
        c: 'Look for Import, Share, Preset or Face Data inside the official character-creation interface',
      },
      {
        t: 'li',
        c: 'Confirm whether the source and destination use the same region, server, platform and game version',
      },
      { t: 'li', c: 'Use only codes or files generated by the official client' },
      { t: 'li', c: 'Keep a screenshot of your current appearance before replacing a preset' },
      { t: 'h', c: 'What should you avoid?' },
      {
        t: 'p',
        c: 'Do not download executable tools, modified clients or unknown preset files. Search results and community posts do not prove that a code is compatible, current or safe.',
      },
      { t: 'h', c: 'What information is still needed?' },
      {
        t: 'table',
        head: ['Field', 'Current status'],
        rows: [
          ['Official import steps', 'Not documented in registered sources'],
          ['Face-code format', 'Unconfirmed'],
          ['PC and console compatibility', 'Unconfirmed'],
          ['Cross-region or cross-server transfer', 'Unconfirmed'],
          ['Mobile compatibility', 'Unconfirmed'],
        ],
      },
      {
        t: 'quote',
        c: 'This page will be converted into a step-by-step guide only after official documentation or a reproducible in-game workflow can be verified.',
      },
    ],
  },
  'aniimo-launch-checklist-known-issues': {
    title: 'Aniimo Known Issues & Fixes: Current Patch Status',
    subtitle:
      'Current official fixes and troubleshooting for login, crashes, controllers, error107 and missing progress, checked against the latest patch notes.',
    tag: 'Known issues',
    lead: 'Start with the October 15 patch fixes and official troubleshooting below for crashes, Steam controllers, error107 and support reports. Sources were checked October 16; this is not live server monitoring, and a patch-specific fix does not guarantee that every similar symptom has disappeared on every device.',
    body: [
      ...supportFaqBlocks('en'),
      { t: 'h', c: 'September 23 official service status' },
      {
        t: 'table',
        head: ['Item', 'Official status'],
        rows: [
          ['Servers', 'Live after version 1.1 maintenance'],
          ['Mobile launch', 'Officially launched globally after the update'],
          ['Opening delay', 'Server opening delayed by five minutes, then opened'],
          [
            'Compensation',
            '500 Glimmers maintenance + 500 Glimmers delay + 1 Sparkling Cube known issues',
          ],
          ['Delivery route', 'Sent through in-game mail; check current mail availability in-game'],
        ],
      },
      { t: 'h', c: 'Officially listed issues and workarounds' },
      {
        t: 'table',
        head: ['Issue', 'Affected scope', 'Official workaround or status'],
        rows: [
          [
            'Reward mail claim error',
            'Some players',
            'Official notice lists the issue; check in-game mail and current notices',
          ],
          [
            '"Stars and Knight" side quest freeze',
            'Some Android devices',
            'Use Performance mode or disable shadows; the upper-right option can skip the scene',
          ],
          [
            'Moonlit Fox ground-effect display',
            'Some situations',
            'Officially acknowledged; no player workaround published',
          ],
          [
            'Link Without Borders reward cannot be clicked',
            'Event reward screen',
            'Click the blank area on the left to claim',
          ],
          [
            'Link Without Borders reward after PC-to-mobile switch',
            'PC then immediate mobile login',
            'Log in again once to restore reward claiming',
          ],
          [
            'Home visual blocks or outlines on mobile',
            'Mobile Home entry',
            'Official notice marks this as fixed',
          ],
        ],
      },
      { t: 'h', c: 'September 29 historical patch' },
      {
        t: 'p',
        c: "Patch 1.0.3616231.0 fixes blurry Irisalis model textures after Transmogging to selected Super Operation: Egg Heist styles. It also updates the Legendary Aniipod: Irisalis acquisition notification icon and the Windchaser's Departure showcase video and image to match in-game effects. This patch does not publish a new universal fix for the other issues listed above.",
      },
      { t: 'h', c: 'September 30 patch 1.0.3629693.0: confirmed fixes' },
      {
        t: 'table',
        head: ['Area', 'Official patch result'],
        rows: [
          [
            'Quests and progression',
            'Multiple progression blocks fixed; Harvest Moon Point requirements reduced',
          ],
          [
            'Egg Heist',
            'Missing Sanctum entrance and Stellarys control-immunity issues fixed; Erlath added; Chaos Stellarys Starine drop rate increased',
          ],
          ['Controller and rewards', 'Selection and reward-claim interactions improved'],
          [
            'Home and mobile',
            'Missing Home models fixed; login and scene-switch performance improved',
          ],
          [
            'Console',
            'Achievement issues, PlayStation Album stutter and an accessory-preview crash fixed',
          ],
          [
            'Compensation',
            '100 Glimmers announced for eligible accounts created before version 1.1',
          ],
        ],
      },
      { t: 'h', c: 'Current playable status' },
      {
        t: 'table',
        head: ['Platform', 'Verified status', 'Checked'],
        rows: [
          ['Official PC launcher', 'Download available from the official site', 'September 18'],
          ['Steam', 'Released and free to play on Windows', 'September 16'],
          ['Xbox Series X|S', 'Free base game and acquisition action available', 'September 16'],
          [
            'PS5',
            'Published launch time has passed; availability can vary by regional store',
            'September 14',
          ],
          [
            'iPhone and iPad',
            'Available in the China App Store; other regions may differ',
            'September 23',
          ],
          [
            'Android',
            'Install shown in the US Google Play listing; availability may vary',
            'September 22',
          ],
        ],
      },
      { t: 'h', c: 'Login, server or connection problems' },
      {
        t: 'p',
        c: 'The official announcement says all servers are live after maintenance, while earlier official patch notes acknowledge frequent disconnects and reconnections. Restart the official client to obtain the latest build, confirm the correct region and server, and record the exact error before reinstalling. A reconnect issue alone does not prove that progress was deleted.',
      },
      { t: 'h', c: 'Game will not launch, crashes or runs poorly' },
      {
        t: 'p',
        c: 'Official patch notes list black-screen and red-screen reports. For a black screen, update the graphics driver, try switching between DX11 and DX12, and disable DLSS and Frame Generation on the login screen. For a red screen, the official temporary workaround is Performance mode. Compare your hardware and free storage with the official requirements before changing files or using third-party tools.',
      },
      { t: 'h', c: 'Quest or progression appears stuck' },
      {
        t: 'p',
        c: 'For the Android "Stars and Knight" side quest, the official notice advises Performance mode, disabling shadows, or using the upper-right option to skip the scene. For every other quest, AniimoDex has no official universal safe skip: do not delete a character or overwrite a save based on an isolated report.',
      },
      { t: 'h', c: 'Multiplayer or cross-platform play does not work' },
      {
        t: 'p',
        c: 'Steam lists cross-platform multiplayer, but the official sources checked here do not document every platform pairing, activity, account-linking step or cross-save rule. Confirm that both players use the same game version and compatible activity before treating a failed invite as a confirmed global bug.',
      },
      { t: 'h', c: 'Save, account or purchase progress looks wrong' },
      {
        t: 'p',
        c: 'Cross-save, cross-progression and purchase transfer are not fully documented in the registered official sources. Avoid unlinking accounts or repeating a purchase until the platform receipt, server, account and character are confirmed. See the Progress & Account Safety guide for an evidence-preserving checklist before contacting official support.',
      },
      { t: 'h', c: 'What counts as a confirmed known issue?' },
      {
        t: 'table',
        head: ['Evidence', 'How AniimoDex labels it'],
        rows: [
          ['Official notice or patch note', 'Officially confirmed'],
          ['Repeatable test with version, platform and steps', 'Reproduced test'],
          ['Multiple community posts without reproducible evidence', 'Community report only'],
          ['One post, screenshot or search snippet', 'Not listed as a confirmed issue'],
        ],
      },
      {
        t: 'quote',
        c: 'Support FAQ rechecked October 11, 2026; historical patch summaries retain their original dates. None of these notices is a live server-status check or a guaranteed fix for every device.',
      },
    ],
  },
  'aniimo-version-1-1-update': {
    title: 'Aniimo 1.1 Patch Notes: S1 Events, Compensation & New Modes',
    subtitle:
      'Official September 23 update details: maintenance compensation, mobile launch, Irisalis, Egg Heist Chaos Mode and S1 events.',
    tag: 'Version 1.1',
    lead: 'Aniimo version 1.1 completed maintenance on September 23, 2026. The official notice says servers are live after a five-minute opening delay, lists compensation, and introduces mobile access, S1 activities and new modes.',
    body: [
      { t: 'h', c: 'Current server and compensation status' },
      {
        t: 'table',
        head: ['Status', 'Official detail'],
        rows: [
          ['Servers', 'Live after September 23 maintenance'],
          ['Mobile platforms', 'Global launch followed the version 1.1 update'],
          ['Opening', 'Five-minute delay, then servers opened'],
          ['Maintenance compensation', '500 Glimmers; players registered before 1.1'],
          ['Opening-delay compensation', '500 Glimmers'],
          ['Known-issue compensation', '1 Sparkling Cube'],
        ],
      },
      { t: 'h', c: "Windchaser's Departure and Irisalis" },
      {
        t: 'p',
        c: "The Irisalis Legendary Journey runs from September 25 at 10:00 to December 10 at 07:59 (UTC+8) and unlocks at Student I. Players collect weekly-limited Iris Petals to craft the Legendary Aniipod: Irisalis. The seasonal Windchaser's Departure Aniipod is described as guaranteeing capture, Perfect Innate Potential, Sparkling Form and exclusive seasonal perks.",
      },
      { t: 'h', c: 'New gameplay modes' },
      {
        t: 'table',
        head: ['Mode', 'Schedule and requirement'],
        rows: [
          [
            'Holo-Battle Interlink',
            'Thursday 04:00 to Monday 03:59 weekly; Trailblazer I; four-player or AI teammates',
          ],
          [
            'Egg Heist Chaos Mode',
            'Unlocks September 24 at 04:00; requires Elite Egg Seeker Tier IV and a Chaos Ticket',
          ],
        ],
      },
      { t: 'h', c: 'Time-limited event calendar' },
      {
        t: 'table',
        head: ['Event', 'Official period (UTC+8)'],
        rows: [
          ['Glamour Star', 'Sep 25 04:00 - Oct 2 03:59'],
          ['Aniimo Discovery', 'Sep 25 04:00 - Oct 9 03:59'],
          ['Vein Abundance: Rosetower Woods', 'Sep 28 04:00 - Oct 5 03:59'],
          ['Vein Abundance: Berylline Vale', 'Oct 5 04:00 - Oct 12 03:59'],
          ['Journey Chronicles', 'Oct 1 04:00 - Oct 29 03:59'],
        ],
      },
      { t: 'h', c: 'Quality-of-life changes worth knowing' },
      { t: 'li', c: 'A Pathfinder voiceover toggle was added under Settings > Audio > Balance.' },
      { t: 'li', c: 'Unobtained Sparkling Forms are temporarily hidden in Aniilog.' },
      {
        t: 'li',
        c: 'Companion Mode no longer requires friends to stand face-to-face before an invite.',
      },
      {
        t: 'li',
        c: 'Home interfaces received new shortcuts, controller navigation and build-snapping improvements.',
      },
      { t: 'h', c: 'September 29 follow-up patch' },
      {
        t: 'p',
        c: "Official patch 1.0.3616231.0 fixes blurry Irisalis model textures after Transmogging to selected Super Operation: Egg Heist styles. It also updates the Legendary Aniipod: Irisalis acquisition notification icon and the Windchaser's Departure showcase video and image to match in-game effects.",
      },
      { t: 'h', c: 'September 30 follow-up patch' },
      {
        t: 'p',
        c: 'Patch 1.0.3629693.0 fixes quest and progression blocks, the missing Egg Heist Sanctum entrance, Stellarys control immunity, Home models, controller interactions and several console issues. It adds Erlath to Egg Heist, increases Chaos Stellarys Starine drops, reduces Harvest Moon Point requirements, improves login and scene switching, and announces 100 Glimmers for eligible pre-1.1 accounts.',
      },
      { t: 'h', c: 'Event schedule checked October 11' },
      {
        t: 'p',
        c: 'Melloblum ended October 5, and Aniimo Discovery ended October 9. The announced Waleetle window ends October 12 at 03:59 (UTC+8); no later replacement has been verified here. Journey Chronicles runs October 1 at 04:00 through October 29 at 03:59, with cumulative login rewards at Student I. Irisalis Legendary Journey is scheduled through December 10 at 07:59. These are announced windows, not independently tested live availability.',
      },
      { t: 'h', c: 'Official issue workarounds introduced with 1.1' },
      {
        t: 'p',
        c: 'The update notice documents an Android workaround for the "Stars and Knight" side quest freeze: use Performance mode, disable shadows, or skip the scene from the upper-right option. It also says players who cannot claim Link Without Borders rewards after moving from PC to mobile should log in again once.',
      },
      {
        t: 'quote',
        c: 'Event source rechecked: October 11, 2026. All times above use UTC+8. Historical patch and compensation notices do not promise current reward eligibility; event availability depends on the in-game notice and unlock requirement.',
      },
    ],
  },
  'aniimo-choose-by-mobility-role': {
    title: 'How to Choose Aniimo by Mobility Ability and Combat Role',
    subtitle:
      'Use official mobility and role fields to shortlist Aniimo for exploration and team functions.',
    tag: 'Selection guide',
    lead: 'Mobility describes field interaction and role describes combat function. Neither field is a strength ranking.',
    body: [
      { t: 'h', c: 'Choose by exploration ability' },
      {
        t: 'table',
        head: ['Mobility', 'Example family', 'Utility'],
        rows: [
          ['Hustle', 'Emberpup', 'Movement'],
          ['Take Off', 'Chirpi', 'Aerial mobility'],
          ['Cloudwalk', 'Nimbi', 'Cloud traversal'],
          ['Cloak', 'Wisptis', 'Stealth'],
          ['Tunnel', 'Budclaw', 'Underground interaction'],
          ['Glow', 'Bulbly', 'Light utility'],
        ],
      },
      { t: 'h', c: 'Choose by combat role' },
      {
        t: 'table',
        head: ['Role', 'Classification'],
        rows: [
          ['DPS', 'Damage'],
          ['Heal', 'Healing'],
          ['Support', 'Support'],
          ['Break', 'Break'],
          ['Regen', 'Regeneration'],
        ],
      },
      {
        t: 'p',
        c: 'Compare evolution, habitats, traits and skills in each Dex entry, then verify performance in the live version.',
      },
      { t: 'quote', c: 'This is a functional selection guide, not a launch tier list.' },
    ],
  },
  'aniimo-launch-watchlist': {
    title: 'Aniimo Launch Watchlist: 12 Creatures with Rich Official Data',
    subtitle:
      'A transparent shortlist based on mobility, habitats, forms, evolution, traits and skills.',
    tag: 'Watchlist',
    lead: 'These entries contain rich official functional data. Inclusion does not mean stronger, rarer or harder to obtain.',
    body: [
      { t: 'h', c: 'How this watchlist is selected' },
      {
        t: 'p',
        c: 'The October 23 Basic Form snapshot is sorted by the number of populated field groups: habitats, mobility, traits, skills, form links and fully resolved evolution. Ties use current official number. The first 12 are shown with their mobility and habitats to help choose which entries to inspect; this measures information coverage, not combat value.',
      },
      { t: 'h', c: 'Launch watchlist' },
      { t: 'table', head: ['Dex', 'Family', 'Published reason'], rows: commonWatchlist },
      {
        t: 'quote',
        c: 'Watchlist means rich official information, not S-tier, rare or mandatory to build.',
      },
    ],
  },
  'aniimo-harvest-gathering-farm-guide': harvestGatheringGuide('en'),
  'aniimo-currencies-and-shops': currenciesGuide('en'),
  'aniimo-prismana-potential-breeding-guide': prismanaPotentialGuide('en'),
  'aniimo-controller-steam-deck-optimization': controllerOptimizationGuide('en'),
};

function supportFaqBlocks(locale: string): LaunchGuideBlock[] {
  const en = locale === 'en';
  const traditional = locale === 'zh-Hant';
  return [
    {
      t: 'h',
      c: en
        ? 'Official FAQ: symptom, next step and repair status'
        : traditional
          ? '官方 FAQ：症狀、下一步與修正狀態'
          : '官方 FAQ：症状、下一步与修复状态',
    },
    {
      t: 'table',
      head: en
        ? ['Symptom / platform', 'Official next step', 'Evidence and limit']
        : traditional
          ? ['症狀 / 平台', '官方下一步', '依據與限制']
          : ['症状 / 平台', '官方下一步', '依据与限制'],
      rows: en
        ? [
            [
              'Steam controller not responding',
              'Library > Aniimo > Manage > Properties > Controller > Disable Steam Input; restart',
              'Launch FAQ workaround; not a complete gamepad compatibility list',
            ],
            [
              'Black screen / crash on PC',
              'Update GPU driver; try DX11 or DX12; disable DLSS / Frame Generation or change anti-aliasing on the login screen',
              'Official troubleshooting, not a guaranteed fix',
            ],
            [
              'Red glow around eyes',
              'Use Performance graphics or set Global Illumination to the lowest setting',
              'This specific visual symptom, not every red-screen problem',
            ],
            [
              'Teleport network error107',
              'Update the official client, retry, then report if it persists',
              'FAQ marks the Idyll teleport issue fixed in 1.0.3551601.0',
            ],
            [
              'Steam has no update but game requests one',
              'FAQ says the prompt should not block play; send logs if stuck',
              'Do not download unofficial patches',
            ],
            [
              'NPC skill / challenge damage not registering',
              'Restart once; if it persists, send logs and reproduction steps',
              'FAQ workaround; no universal quest skip confirmed',
            ],
          ]
        : traditional
          ? [
              [
                'Steam 手柄無反應',
                '收藏庫 > Aniimo > 管理 > 內容 > 控制器 > 停用 Steam Input；重啟遊戲',
                '首發 FAQ 臨時辦法；不是完整手柄相容清單',
              ],
              [
                'PC 黑屏 / 閃退',
                '更新顯示卡驅動；嘗試 DX11 或 DX12；登入畫面關閉 DLSS / 畫格生成或更換反鋸齒',
                '官方排查，不保證修好每台裝置',
              ],
              [
                '眼睛紅光異常',
                '切換效能畫質或將全域光照調至最低',
                '針對此特定顯示症狀，不涵蓋所有紅屏',
              ],
              [
                '傳送 network error107',
                '更新官方客戶端後重試；持續發生時回報',
                'FAQ 標示 Idyll 傳送問題已於 1.0.3551601.0 修正',
              ],
              [
                '遊戲要求更新但 Steam 無更新',
                'FAQ 表示提示不應阻擋遊玩；卡住時提交日誌',
                '不要下載非官方補丁',
              ],
              [
                'NPC 技能 / 挑戰傷害不生效',
                '重啟一次；仍發生時附日誌與重現步驟',
                'FAQ 臨時辦法，未確認通用任務跳過',
              ],
            ]
          : [
              [
                'Steam 手柄无反应',
                '库 > Aniimo > 管理 > 属性 > 控制器 > 禁用 Steam Input；重启游戏',
                '首发 FAQ 临时办法；不是完整手柄兼容清单',
              ],
              [
                'PC 黑屏 / 闪退',
                '更新显卡驱动；尝试 DX11 或 DX12；登录画面关闭 DLSS / 帧生成或更换抗锯齿',
                '官方排查，不保证修好每台设备',
              ],
              [
                '眼睛红光异常',
                '切换性能画质或将全局光照调至最低',
                '针对此特定显示症状，不涵盖所有红屏',
              ],
              [
                '传送 network error107',
                '更新官方客户端后重试；持续发生时报告',
                'FAQ 标示 Idyll 传送问题已于 1.0.3551601.0 修复',
              ],
              [
                '游戏要求更新但 Steam 无更新',
                'FAQ 表示提示不应阻挡游玩；卡住时提交日志',
                '不要下载非官方补丁',
              ],
              [
                'NPC 技能 / 挑战伤害不生效',
                '重启一次；仍发生时附日志与复现步骤',
                'FAQ 临时办法，未确认通用任务跳过',
              ],
            ],
    },
    {
      t: 'h',
      c: en
        ? 'How do I report a bug and find the logs?'
        : traditional
          ? '如何回報 Bug 與找到日誌？'
          : '如何报告 Bug 与找到日志？',
    },
    {
      t: 'p',
      c: en
        ? 'Use the in-game Menu > Support or F10. If the game will not open, use the official Support Center linked in Sources or email aniimo_support@aniimo.com. Include platform, version, region/server, UID, error time and reproduction steps. Send account identifiers, receipts and logs privately to official support, not a public comment or AniimoDex.'
        : traditional
          ? '遊戲內選單 > Support 或 F10。無法啟動時，使用本頁來源中的官方 Support Center 或 aniimo_support@aniimo.com。附平台、版本、地區/伺服器、UID、錯誤時間與重現步驟；帳號識別資料、收據和日誌只私下傳給官方客服，不要公開留言或傳給 AniimoDex。'
          : '游戏内菜单 > Support 或 F10。无法启动时，使用本页来源中的官方 Support Center 或 aniimo_support@aniimo.com。附平台、版本、地区/服务器、UID、错误时间与复现步骤；账号识别资料、收据和日志只私下发给官方客服，不要公开留言或发给 AniimoDex。',
    },
    {
      t: 'p',
      c: en
        ? 'On Windows, inspect AppData > LocalLow > Aniimo > Aniimo under your own user profile, enabling hidden folders if needed. Look for Player.log / Player-prev.log or player.log / player_prev.log. The FAQ prints a path without the user-name segment; the profile-relative route here clarifies that omission and has not been tested on your installation. If absent, ask support rather than moving or deleting files. After emailing logs, tell the support ticket which sending email you used.'
        : traditional
          ? 'Windows 可在自己的使用者資料夾內查看 AppData > LocalLow > Aniimo > Aniimo，必要時顯示隱藏資料夾。尋找 Player.log / Player-prev.log 或 player.log / player_prev.log。FAQ 原文路徑省略使用者名稱；這裡按使用者資料夾補充說明，尚未實測你的安裝。找不到時詢問客服，不要移動或刪除檔案；寄出日誌後在工單告知寄件信箱。'
          : 'Windows 可在自己的用户文件夹内查看 AppData > LocalLow > Aniimo > Aniimo，必要时显示隐藏文件夹。寻找 Player.log / Player-prev.log 或 player.log / player_prev.log。FAQ 原文路径省略用户名；这里按用户文件夹补充说明，尚未实测你的安装。找不到时询问客服，不要移动或删除文件；发出日志后在工单告知发件邮箱。',
    },
    {
      t: 'quote',
      c: en
        ? 'FAQ checked October 11, 2026; the developer post was last edited September 19. These steps are official historical guidance, not proof of a new October bug or repair.'
        : traditional
          ? 'FAQ 於 2026 年 10 月 11 日核對；開發者原帖最後編輯為 9 月 19 日。上述為官方歷史指引，不代表 10 月新增 Bug 或已完成新修正。'
          : 'FAQ 于 2026 年 10 月 11 日核对；开发者原帖最后编辑为 9 月 19 日。上述为官方历史指引，不代表 10 月新增 Bug 或已完成新修复。',
    },
  ];
}

function controllerGuide(locale: string): LaunchGuide {
  const en = locale === 'en';
  const traditional = locale === 'zh-Hant';
  return {
    title: en
      ? 'Aniimo Languages, Controller and Steam Deck Support'
      : traditional
        ? 'Aniimo 伊莫語言、手柄與 Steam Deck 支援狀態'
        : 'Aniimo 伊莫语言、手柄与 Steam Deck 支持状态',
    subtitle: en
      ? 'Official Steam controller troubleshooting, the November Steam Deck support plan and a clearly labeled community Proton workaround.'
      : traditional
        ? '官方 Steam 手柄排查、11 月 Steam Deck 支援計畫，以及明確標示的社群 Proton 臨時辦法。'
        : '官方 Steam 手柄排查、11 月 Steam Deck 支持计划，以及明确标示的社区 Proton 临时办法。',
    tag: en ? 'Compatibility' : traditional ? '相容性' : '兼容性',
    lead: en
      ? 'For a Steam controller that does not respond, the official FAQ says to disable Steam Input and restart. Full Steam Deck support was planned for November, not confirmed complete. The FAQ was rechecked October 11; neither a plan nor its community workaround is a Steam Deck Verified rating.'
      : traditional
        ? 'Steam 手柄無反應時，官方 FAQ 建議停用 Steam Input 並重啟。完整 Steam Deck 支援原計畫為 11 月，尚未核驗完成。10 月 11 日重新核對 FAQ；計畫或社群臨時辦法均不是 Steam Deck Verified 等級。'
        : 'Steam 手柄无反应时，官方 FAQ 建议禁用 Steam Input 并重启。完整 Steam Deck 支持原计划为 11 月，尚未核验完成。10 月 11 日重新核对 FAQ；计划或社区临时办法均不是 Steam Deck Verified 等级。',
    body: [
      {
        t: 'h',
        c: en
          ? 'How do I fix a Steam controller that is not working?'
          : traditional
            ? 'Steam 手柄無反應怎麼辦？'
            : 'Steam 手柄无反应怎么办？',
      },
      {
        t: 'p',
        c: en
          ? 'In Steam Library, open Aniimo > Manage > Properties > Controller, select Disable Steam Input, then restart the game. This is the official launch FAQ workaround, not confirmation for every controller model. Record your gamepad model and client version if it still fails.'
          : traditional
            ? 'Steam 收藏庫開啟 Aniimo > 管理 > 內容 > 控制器，選擇停用 Steam Input，再重啟遊戲。這是官方首發 FAQ 的臨時辦法，不保證所有手柄型號相容；無效時記錄手柄型號與客戶端版本。'
            : 'Steam 库打开 Aniimo > 管理 > 属性 > 控制器，选择禁用 Steam Input，再重启游戏。这是官方首发 FAQ 的临时办法，不保证所有手柄型号兼容；无效时记录手柄型号与客户端版本。',
      },
      {
        t: 'h',
        c: en
          ? 'Is Aniimo Steam Deck support complete?'
          : traditional
            ? 'Steam Deck 支援已完成嗎？'
            : 'Steam Deck 支持已完成吗？',
      },
      {
        t: 'p',
        c: en
          ? 'The December 8 Season 2 update notice states that Aniimo now runs better on Steam Deck and has passed Steam Deck compatibility verification, and also adds native macOS support for the Steam version. Previously, the September 19 launch FAQ listed full Steam Deck compatibility as a November target. As of December 9, this status comes from the official pre-maintenance update notice and has not yet been independently tested after the December 10 maintenance.'
          : traditional
            ? '12 月 8 日 S2 更新公告宣布遊戲已改善 Steam Deck 執行表現並通過 Steam Deck 相容性認證，同時 Steam 版現已原生支援 macOS。此前 9 月 19 日首發 FAQ 曾將完整相容列為 11 月目標。截至 12 月 9 日，此狀態來自官方維護前公告，尚未在 12 月 10 日維護後實機複測。'
            : '12 月 8 日 S2 更新公告宣布游戏已优化 Steam Deck 运行表现并通过 Steam Deck 兼容性认证，同时 Steam 版现已原生支持 macOS。此前 9 月 19 日首发 FAQ 曾将完整兼容列为 11 月目标。截至 12 月 9 日，此状态来自官方维护前公告，尚未在 12 月 10 日维护后实机复测。',
      },
      {
        t: 'h',
        c: en
          ? 'What controller and console upgrades arrive in Season 2 (Dec 10)?'
          : traditional
            ? 'S2 更新（12 月 10 日）帶來哪些手柄與主機優化？'
            : 'S2 更新（12 月 10 日）带来哪些手柄与主机优化？',
      },
      {
        t: 'table',
        head: en
          ? ['Area', 'Announced S2 change (Dec 8 notice)']
          : traditional
            ? ['項目', '12 月 8 日公告確認改動']
            : ['项目', '12 月 8 日公告确认改动'],
        rows: en
          ? [
              ['Controller UX', 'Precise item quantity adjustment, improved Home interaction priority and radial menu shortcuts, and simplified Party management closer to PC.'],
              ['PS5 DualSense', 'Added motion-control flight ("Steering Wheel Mode" and "Flight Mode" with sensitivity/invert/reset) and two new vibration modes.'],
              ['Console Upscaling & Account', 'Added QSSR on PS5, upgraded PSSR AI on PS5 Pro, FSR 4.1 on Xbox, plus a User Center shortcut and account-unlinking option.'],
            ]
          : traditional
            ? [
                ['手柄操作', '支援精確調整道具數量、改善家園互動優先級與輪盤快捷選單，並簡化隊伍管理使操作更貼近 PC。'],
                ['PS5 DualSense', '新增體感飛行（提供「方向盤模式」與「飛行模式」，可調靈敏度/反轉/重置）以及兩種新震動模式。'],
                ['主機超解析與帳號', 'PS5 新增 QSSR、PS5 Pro 新增升級版 PSSR AI、Xbox 新增 FSR 4.1 超解析支援，並新增 User Center 捷徑與帳號解除綁定選項。'],
              ]
            : [
                ['手柄操作', '支持精确调整道具数量、优化家园交互优先级与轮盘快捷菜单，并简化队伍管理使操作更贴近 PC。'],
                ['PS5 DualSense', '新增体感飞行（提供“方向盘模式”与“飞行模式”，可调灵敏度/反转/重置）以及两种新振动模式。'],
                ['主机超分与账号', 'PS5 新增 QSSR、PS5 Pro 新增升级版 PSSR AI、Xbox 新增 FSR 4.1 超分辨率支持，并新增 User Center 快捷入口与账号解绑选项。'],
              ],
      },
      {
        t: 'h',
        c: en
          ? 'What is the community Proton workaround?'
          : traditional
            ? '社群 Proton 臨時辦法是什麼？'
            : '社区 Proton 临时办法是什么？',
      },
      {
        t: 'p',
        c: en
          ? 'The developer republished a community suggestion: Steam Library > Aniimo > Properties > Compatibility, force Proton 10.0.0-4. It is not an AniimoDex-tested fix, a compatibility guarantee or an instruction to install third-party builds. Note your original setting and restore it if the workaround fails.'
          : traditional
            ? '開發者轉載社群建議：Steam 收藏庫 > Aniimo > 內容 > 相容性，強制使用 Proton 10.0.0-4。這不是 AniimoDex 實測修正、相容保證或安裝第三方版本的指示。先記錄原設定，無效時恢復。'
            : '开发者转载社区建议：Steam 库 > Aniimo > 属性 > 兼容性，强制使用 Proton 10.0.0-4。这不是 AniimoDex 实测修复、兼容保证或安装第三方版本的指示。先记录原设置，无效时恢复。',
      },
      {
        t: 'h',
        c: en
          ? 'Which languages and controller models are supported?'
          : traditional
            ? '支援哪些語言和手柄型號？'
            : '支持哪些语言和手柄型号？',
      },
      {
        t: 'p',
        c: en
          ? 'Use the current language table on your official storefront, distinguishing interface, subtitles and audio. The sources here do not provide a complete PC gamepad matrix, rebinding specification or tested performance profile for handheld PCs. Console support does not prove every PC controller works.'
          : traditional
            ? '查看你所在官方商店的最新語言表，區分介面、字幕與語音。本頁來源沒有提供完整 PC 手柄清單、按鍵重綁規格或掌機效能實測；主機支援不能證明所有 PC 手柄均可使用。'
            : '查看你所在官方商店的最新语言表，区分界面、字幕与语音。本页来源没有提供完整 PC 手柄清单、按键重绑规格或掌机性能实测；主机支持不能证明所有 PC 手柄均可使用。',
      },
      {
        t: 'h',
        c: en
          ? 'How do I report a persistent control or Deck issue?'
          : traditional
            ? '如何回報持續發生的控制或 Deck 問題？'
            : '如何报告持续发生的控制或 Deck 问题？',
      },
      {
        t: 'p',
        c: en
          ? 'Use Menu > Support or F10. If the game cannot launch, use the official Support Center in Sources or aniimo_support@aniimo.com. Include client version, device/controller model, Proton version when applicable, exact error and reproduction steps. Keep account details and logs private.'
          : traditional
            ? '使用選單 > Support 或 F10；無法啟動時用來源中的官方 Support Center 或 aniimo_support@aniimo.com。附客戶端版本、裝置/手柄型號、適用時的 Proton 版本、完整錯誤與重現步驟。帳號資料和日誌不要公開。'
            : '使用菜单 > Support 或 F10；无法启动时用来源中的官方 Support Center 或 aniimo_support@aniimo.com。附客户端版本、设备/手柄型号、适用时的 Proton 版本、完整错误与复现步骤。账号资料和日志不要公开。',
      },
      {
        t: 'quote',
        c: en
          ? 'FAQ checked October 11, 2026; last edited September 19. Official guidance, developer plans and community-origin advice are separated above.'
          : traditional
            ? 'FAQ 於 2026 年 10 月 11 日核對，原帖最後編輯為 9 月 19 日；上文區分官方指引、開發計畫與社群辦法。'
            : 'FAQ 于 2026 年 10 月 11 日核对，原帖最后编辑为 9 月 19 日；上文区分官方指引、开发计划与社区办法。',
      },
    ],
  };
}

function novemberAccountBlocks(locale: string, slug: string): LaunchGuideBlock[] {
  const t = (en: string, hans: string, hant: string) => locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  const blocks: LaunchGuideBlock[] = [
    { t: 'h', c: t('November 5: Steam/Epic unlink versus account recovery', '11月5日：区分 Steam／Epic 解绑与账号恢复', '11月5日：區分 Steam／Epic 解除綁定與帳號恢復') },
    { t: 'p', c: t('Patch v1.1.3880756.0 adds platform-account unlink for Steam and Epic Games under Settings > Account Settings. This confirms an in-game unlink entry for those two platforms, not a tested relink or save-transfer workflow. It does not establish PSN/Xbox self-unlink, shared progress or purchase transfer.', 'v1.1.3880756.0 新增 Steam、Epic Games 平台账号解绑入口：Settings > Account Settings。这确认了两个平台的游戏内解绑功能，不是本站实测过的重绑或存档转移流程，也不能证明 PSN／Xbox 自助解绑、进度共享或购买转移。', 'v1.1.3880756.0 新增 Steam、Epic Games 平台帳號解除綁定入口：Settings > Account Settings。這確認了兩個平台的遊戲內解除綁定功能，不是本站實測過的重新綁定或存檔轉移流程，也不能證明 PSN／Xbox 自助解除綁定、進度共享或購買轉移。') },
    { t: 'table', head: [t('Your goal', '你的目标', '你的目標'), t('Appropriate route', '对应途径', '對應途徑'), t('Check before proceeding', '操作前核对', '操作前核對')], rows: [
      [t('Unlink Steam or Epic intentionally', '主动解除 Steam 或 Epic 绑定', '主動解除 Steam 或 Epic 綁定'), 'Settings > Account Settings', t('Privately record platform account, Aniimo UID/email and server. Check that you retain a working intended login and read the current confirmation. The patch gives no complete relink prerequisites, limits or cooldown.', '私下记录平台账号、伊莫 UID／邮箱与服务器；确认仍掌握可用的目标登录方式，并阅读当前确认提示。补丁未给出完整重绑前提、次数限制或冷却时间。', '私下記錄平台帳號、伊莫 UID／信箱與伺服器；確認仍掌握可用的目標登入方式，並閱讀目前確認提示。補丁未給出完整重新綁定前提、次數限制或冷卻時間。')],
      [t('Wrong UID, missing progress or pending recovery ticket', 'UID 不符、进度缺失或恢复工单处理中', 'UID 不符、進度缺失或恢復工單處理中'), t('Verify original server and character; use official private support for the account discrepancy.', '先核对原服务器与角色，账号差异交由官方私密支持核对。', '先核對原伺服器與角色，帳號差異交由官方私密支援核對。'), t('Do not use unlink as a trial fix or create replacement progress while recovery is unresolved. The older support relink route below is dated context; use support’s current instructions.', '恢复未明时不要用解绑试修，也不要创建替代进度。下方旧客服重绑途径作为带日期背景，以客服当前指引为准。', '恢復未明時不要用解除綁定試修，也不要建立替代進度。下方舊客服重新綁定途徑作為帶日期背景，以客服目前指引為準。')],
      [t('Move saves or purchases between platforms', '跨平台转移存档或购买', '跨平台轉移存檔或購買'), t('Confirm that specific platform pair and account operation through official documentation or support.', '通过官方文档或支持确认具体平台组合与账号操作。', '透過官方文件或支援確認具體平台組合與帳號操作。'), t('Multiplayer, unlink and cross-save are separate capabilities. Neither a PS5 invitation fix nor the Steam/Epic unlink entry proves save or entitlement transfer.', '多人联机、解绑与跨平台存档是不同能力；PS5 邀请修复或 Steam／Epic 解绑入口均不能证明存档与权益转移。', '多人連線、解除綁定與跨平台存檔是不同能力；PS5 邀請修正或 Steam／Epic 解除綁定入口均不能證明存檔與權益轉移。')],
    ] },
    { t: 'link', href: sourceById.get('aniimo-patch-1-1-3880756-2026-11-05')!.url, c: t('Official November 5 account adjustment, checked November 6', '官方11月5日账号调整，11月6日核对', '官方11月5日帳號調整，11月6日核對') },
    { t: 'h', c: t('Platform background and earlier dated support references', '平台背景与较早的支持记录', '平台背景與較早的支援紀錄') },
  ];
  return slug === 'aniimo-progress-account-safety' ? blocks : [
    blocks[0], blocks[1], blocks[3],
    { t: 'link', href: '/guide/aniimo-progress-account-safety', c: t('Before unlinking: check login access, UID and the appropriate recovery route', '解绑前：核对登录方式、UID 与对应恢复途径', '解除綁定前：核對登入方式、UID 與對應恢復途徑') },
    blocks[4],
  ];
}

function accountFaqBlocks(locale: string): LaunchGuideBlock[] {
  const en = locale === 'en';
  const traditional = locale === 'zh-Hant';
  return [
    {
      t: 'h',
      c: en
        ? 'Steam account switching: what should I check first?'
        : traditional
          ? '切換 Steam 帳號前先確認什麼？'
          : '切换 Steam 账号前先确认什么？',
    },
    {
      t: 'p',
      c: en
        ? 'Distinguish the Steam account, the linked Aniimo UID/email, and the selected region/server. Before changing anything, privately record all three and the expected character. If the UID is wrong or a character looks absent, stop before creating a replacement or unlinking. The October support relink procedure predates the November 5 Steam/Epic unlink entry above; neither source establishes a complete cross-save workflow.'
        : traditional
          ? '區分 Steam 帳號、綁定的 Aniimo UID/信箱、所選地區/伺服器。改動前私下記錄三者及預期角色；UID 不符或角色缺失時，不要建立替代角色或自行解除綁定。10月客服重新綁定流程早於上方11月5日 Steam／Epic 解除綁定入口，兩者都沒有確立完整跨平台存檔流程。'
          : '区分 Steam 账号、绑定的 Aniimo UID/邮箱、所选地区/服务器。改动前私下记录三者及预期角色；UID 不符或角色缺失时，不要创建替代角色或自行解绑。10月客服重绑流程早于上方11月5日 Steam／Epic 解绑入口，两者都没有确立完整跨平台存档流程。',
    },
    {
      t: 'h',
      c: en
        ? 'What if Steam says my email is already linked to another game?'
        : traditional
          ? 'Steam 提示信箱已綁定其他遊戲怎麼辦？'
          : 'Steam 提示邮箱已绑定其他游戏怎么办？',
    },
    {
      t: 'p',
      c: en
        ? 'The official launch FAQ associates this specific message with data conflicts from earlier tests and links an Aniimo Beta Test Reward Steam Account Linking Survey. This is distinct from the lost-progress account-choice survey and the Steam/PSN/Xbox relink ticket. Open the official FAQ from Sources to check its current survey link; if unavailable, contact official support. Do not assume every linking error has the same cause or provide account details to community forms.'
        : traditional
          ? '官方首發 FAQ 將這個特定訊息與早期測試資料衝突相關聯，並連結 Aniimo Beta Test Reward Steam Account Linking Survey。它不同於進度遺失的帳號選擇問卷，也不同於 Steam/PSN/Xbox 重綁工單。由本頁來源開啟官方 FAQ 核對目前問卷連結；不可用時聯絡官方客服。不要假定所有綁定錯誤同因，也不要將帳號資料填入社群表單。'
          : '官方首发 FAQ 将这个特定提示与早期测试数据冲突相关联，并链接 Aniimo Beta Test Reward Steam Account Linking Survey。它不同于进度丢失的账号选择问卷，也不同于 Steam/PSN/Xbox 重绑工单。由本页来源打开官方 FAQ 核对当前问卷链接；不可用时联系官方客服。不要假定所有绑定错误同因，也不要将账号资料填入社区表单。',
    },
    {
      t: 'h',
      c: en
        ? 'Where should I send account evidence?'
        : traditional
          ? '帳號證據應傳到哪裡？'
          : '账号证据应发到哪里？',
    },
    {
      t: 'p',
      c: en
        ? 'Use Menu > Support or F10, the official Support Center linked in Sources, or aniimo_support@aniimo.com if the game cannot open. Send UID, email, receipts and logs only through official private support. AniimoDex does not recover accounts or collect these details. The historical 72-hour survey target is not a current guaranteed response time.'
        : traditional
          ? '使用選單 > Support 或 F10；遊戲無法開啟時使用來源中的官方 Support Center 或 aniimo_support@aniimo.com。UID、信箱、收據與日誌只透過官方私人客服提交；AniimoDex 不恢復帳號也不收集這些資料。歷史問卷的 72 小時目標不是目前保證回覆時間。'
          : '使用菜单 > Support 或 F10；游戏无法打开时使用来源中的官方 Support Center 或 aniimo_support@aniimo.com。UID、邮箱、收据与日志只通过官方私密客服提交；AniimoDex 不恢复账号也不收集这些资料。历史问卷的 72 小时目标不是当前保证回复时间。',
    },
    {
      t: 'quote',
      c: en
        ? 'Linking-error FAQ rechecked October 11, 2026; recovery and relink announcements retain their original dates. No recovery outcome or survey availability was tested.'
        : traditional
          ? '綁定錯誤 FAQ 於 2026 年 10 月 11 日重新核對；恢復與重綁公告保留原日期。尚未實測恢復結果或問卷可用性。'
          : '绑定错误 FAQ 于 2026 年 10 月 11 日重新核对；恢复与重绑公告保留原日期。尚未实测恢复结果或问卷可用性。',
    },
  ];
}

function roadmapChecksBlocks(locale: string): LaunchGuideBlock[] {
  const en = locale === 'en';
  const traditional = locale === 'zh-Hant';
  return [
    {
      t: 'h',
      c: en
        ? 'October 29 update versus the historical October 1 plan'
        : traditional
          ? '10月29日更新與10月1日歷史計畫'
          : '10月29日更新与10月1日历史计划',
    },
    {
      t: 'p',
      c: en
        ? 'Checked November 1: the October 29 update now lists Hue Swap for Credits and Legendary Aniipod replacement, with individual unlocks, unchanged Acquired Potential and exclusions for Irisalis, Helion and Lunara. Use the linked item guide for those current rules. The tables below preserve what Dev Dispatch Vol. 1 planned on October 1, not current implementation status. That later notice does not prove every Irisalis compensation or mobile-performance plan has shipped.'
        : traditional
          ? '11月1日核對：10月29日更新現已列出消耗 Credits 的 Hue Swap 與傳說 Aniipod 替換，並明定個體解鎖、不改變 Acquired Potential，以及排除 Irisalis、Helion、Lunara。這些現行公告規則請見道具指南。下表保留10月1日 Dev Dispatch Vol. 1 當時的計畫，不是目前實裝狀態；後續公告也不代表所有 Irisalis 補償或手機效能計畫均已交付。'
          : '11月1日核对：10月29日更新现已列出消耗 Credits 的 Hue Swap 与传奇 Aniipod 替换，并明定个体解锁、不改变 Acquired Potential，以及排除 Irisalis、Helion、Lunara。这些现行公告规则请见道具指南。下表保留10月1日 Dev Dispatch Vol. 1 当时的计划，不是当前实装状态；后续公告也不代表所有 Irisalis 补偿或手机性能计划均已交付。',
    },
    { t: 'link', href: '/guide/aniimo-prismana-potential-breeding-guide', c: en ? 'Current hue and growth item decision table' : traditional ? '目前色彩與養成道具選擇表' : '当前色彩与养成道具选择表' },
  ];
}

function harvestGatheringGuide(locale: string): LaunchGuide {
  const text = (en: string, hans: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  return {
    title: text(
      'Aniimo Harvest Gathering: Historical Schedule & Current Home Guide',
      '伊莫丰收聚会：历史排期与当前家园指南',
      '伊莫豐收聚會：歷史排期與目前家園指南'
    ),
    subtitle: text(
      'Find the current Home season first; October crop bonuses and opening dates remain historical records.',
      '先找到当前家园赛季入口；10月作物增益与开放日期仅作历史记录。',
      '先找到目前家園賽季入口；10月作物增益與開放日期僅作歷史紀錄。'
    ),
    tag: text('Home & Event', '家园与活动', '家園與活動'),
    lead: text(
      'The announced October 20–21 opening dates are now past. This page preserves the October 15 Harvest Gathering schedule and crop-bonus notice; it does not establish whether the event or bonus is still available. Check the current in-game event panel before planting for rewards or buying task furniture.',
      '公告中的 10 月 20–21 日开放日期已过。本页保留 10 月 15 日丰收聚会排期与作物增益记录，不代表活动或增益目前仍然有效。为奖励种植或购买任务家具前，请先查看游戏内当前活动面板。',
      '公告中的 10 月 20–21 日開放日期已過。本頁保留 10 月 15 日豐收聚會排期與作物增益記錄，不代表活動或增益目前仍然有效。為獎勵種植或購買任務家具前，請先查看遊戲內目前活動面板。'
    ),
    body: [
      { t: 'h', c: text('Looking for the current Home season?', '在找当前家园活动？', '在找目前家園活動？') },
      { t: 'p', c: text('The October 29 season update replaces Harvest Moon Festival with Magical Wonder Night. For current entry requirements, old-item conversion and stage locks, use the Home guide below. Do not buy furniture or plant crops based on this historical opening schedule.', '10月29日换季公告将 Harvest Moon Festival 切换为 Magical Wonder Night。当前入口条件、旧物品转换与阶段锁请查看下方家园指南；不要按本页历史排期购买家具或安排种植。', '10月29日換季公告將 Harvest Moon Festival 切換為 Magical Wonder Night。目前入口條件、舊物品轉換與階段鎖請查看下方家園指南；不要按本頁歷史排期購買家具或安排種植。') },
      { t: 'link', href: '/guide/aniimo-rv-homeland-guide', c: text('Current Home season: entry checks and old-item destinations', '当前家园赛季：入口检查与旧物品去向', '目前家園賽季：入口檢查與舊物品去向') },
      { t: 'h', c: text('Historical October schedule and crop notice', '10月历史排期与作物公告', '10月歷史排期與作物公告') },
      ...october15PatchBlocks(locale, 'aniimo-rv-homeland-guide'),
      {
        t: 'h',
        c: text(
          'What are the Get-Together furniture requirements?',
          '团聚任务需要哪些家具？',
          '團聚任務需要哪些家具？'
        ),
      },
      {
        t: 'p',
        c: text(
          'The registered official sources do not specify a furniture recipe, required quantities or a reproducible completion workflow for this task. Check the in-game task and furniture names before buying. AniimoDex cannot confirm a seven-piece combination.',
          '已登记的官方来源没有提供此任务的家具配方、数量或可复现的完成流程。购买前请核对游戏内任务说明与家具名称；本站无法确认七件家具组合。',
          '已登記的官方來源沒有提供此任務的家具配方、數量或可重現的完成流程。購買前請核對遊戲內任務說明與家具名稱；本站無法確認七件家具組合。'
        ),
      },
      {
        t: 'h',
        c: text(
          'Which farming bonuses are confirmed?',
          '哪些种植增益已有依据？',
          '哪些種植增益已有依據？'
        ),
      },
      {
        t: 'p',
        c: text(
          'The patch confirms higher mutation rates for the two named crops and more Harvest Moon Points from their crafted products. It does not publish a multiplier, a 3×3 adjacency bonus, an RV level requirement or an optimal layout. Event shop stock, costs and future availability must be checked in-game.',
          '补丁确认两种指定作物变异率提高，其加工产物获得更多 Harvest Moon Points；未公布具体倍率、3×3 邻接加成、房车等级要求或最优布局。活动商店库存、价格及后续返场情况需在游戏内核对。',
          '補丁確認兩種指定作物變異機率提高，其加工產物獲得更多 Harvest Moon Points；未公布具體倍率、3×3 鄰接加成、房車等級要求或最佳佈局。活動商店庫存、價格及後續再推出情況需在遊戲內核對。'
        ),
      },
    ],
  };
}

function currenciesGuide(locale: string): LaunchGuide {
  const text = (en: string, hans: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  return {
    title: text(
      'Aniimo Currencies: Rewards & Spending Checks',
      'Aniimo 货币与奖励：领取条件与消费核对',
      'Aniimo 貨幣與獎勵：領取條件與消費核對'
    ),
    subtitle: text(
      'Compare Hypnyto handbook rewards and catch-up rules, then check currency eligibility and Sparkling Cube probabilities.',
      '先对照 Hypnyto 手册奖励与追赶规则，再核对货币领取资格和 Sparkling Cube 概率。',
      '先對照 Hypnyto 手冊獎勵與追趕規則，再核對貨幣領取資格和 Sparkling Cube 機率。'
    ),
    tag: text('Currencies & Rewards', '货币与奖励', '貨幣與獎勵'),
    lead: text(
      'Official announcements establish specific rewards and bonuses, not a complete currency exchange table or a universal spending order. Check your account eligibility, current shop price and item description before using a limited resource.',
      '官方公告确认部分奖励与增益，并未提供完整货币兑换表或通用消费排名。使用稀缺资源前，请核对账号资格、当前商店价格及道具说明。',
      '官方公告確認部分獎勵與增益，並未提供完整貨幣兌換表或通用消費排名。使用稀缺資源前，請核對帳號資格、目前商店價格及道具說明。'
    ),
    body: [
      ...getHandbookBlocks(locale),
      {
        t: 'h',
        c: text(
          'Which rewards and bonuses are documented?',
          '哪些奖励与增益已公布？',
          '哪些獎勵與增益已公布？'
        ),
      },
      {
        t: 'p',
        c: text(
          'The October 15 patch announces 100 Glimmers for accounts registered before the version 1.1 update. The September 23 notice records 500 Glimmers for maintenance, 500 for the opening delay and one Sparkling Cube for known issues. Historical announcements do not guarantee that old reward mail is still claimable.',
          '10 月 15 日补丁公告列出 100 Glimmers，资格为 1.1 更新前完成注册的账号。9 月 23 日公告记录了维护 500 Glimmers、开服延迟 500 Glimmers，以及已知问题补偿 1 个 Sparkling Cube；历史公告不保证旧奖励邮件目前仍可领取。',
          '10 月 15 日補丁公告列出 100 Glimmers，資格為 1.1 更新前完成註冊的帳號。9 月 23 日公告記錄了維護 500 Glimmers、開服延遲 500 Glimmers，以及已知問題補償 1 個 Sparkling Cube；歷史公告不保證舊獎勵郵件目前仍可領取。'
        ),
      },
      {
        t: 'p',
        c: text(
          'The October 15 Home Season bonus increases Harvest Moon Points from products crafted with Moondew Radish and Waxing Moon Pepper. No exact multiplier or complete event-shop exchange list is published in that notice. Batlock Holmes is listed under Shop > Recommended; the notice does not say it can be purchased with Harvest Moon Points.',
          '10 月 15 日家园增益提高 Moondew Radish 与 Waxing Moon Pepper 加工产物的 Harvest Moon Points；公告未给出具体倍率或完整活动商店兑换表。Batlock Holmes 位于 Shop > Recommended，公告没有确认可用 Harvest Moon Points 购买。',
          '10 月 15 日家園增益提高 Moondew Radish 與 Waxing Moon Pepper 加工產物的 Harvest Moon Points；公告未給出具體倍率或完整活動商店兌換表。Batlock Holmes 位於 Shop > Recommended，公告沒有確認可用 Harvest Moon Points 購買。'
        ),
      },
      {
        t: 'h',
        c: text(
          'What does a Sparkling Cube probability describe?',
          'Sparkling Cube 概率描述的是什么？',
          'Sparkling Cube 機率描述的是什麼？'
        ),
      },
      {
        t: 'table',
        head: [text('Cube target', '魔方目标', '魔方目標'), 'Normal', 'Dazzling', 'Shadow'],
        rows: [
          [text('Egg Heist egg', 'Egg Heist 蛋', 'Egg Heist 蛋'), '99%', '0%', '1%'],
          [text('Other egg', '非 Egg Heist 蛋', '非 Egg Heist 蛋'), '99%', '1%', '0%'],
        ],
      },
      {
        t: 'p',
        c: text(
          'These are Sparkling style outcomes for the specified cube and egg combination. A 1% chance is not a guaranteed Shadow result and does not establish a species, stat tier or optimal spending strategy. Verify the exact item and target before confirming use.',
          '这些概率对应指定魔方与蛋组合的 Sparkling 样式结果。1% 不代表暗影保底，也不能据此保证物种、潜力档位或最优消费策略。确认使用前请核对道具与目标。',
          '這些機率對應指定魔方與蛋組合的 Sparkling 樣式結果。1% 不代表暗影保底，也不能據此保證物種、潛力檔位或最佳消費策略。確認使用前請核對道具與目標。'
        ),
      },
      {
        t: 'h',
        c: text(
          'How should I compare shop purchases?',
          '如何比较商店购买选项？',
          '如何比較商店購買選項？'
        ),
      },
      {
        t: 'p',
        c: text(
          'Compare the displayed currency, price, purchase limit, expiry and item effect with your own goal. The registered sources do not establish monthly-pass returns, stamina-reset efficiency, Starine crafting uses or permanent item exclusivity, so this page does not rank those purchases.',
          '按自己的目标比较界面显示的币种、价格、限购、有效期与道具效果。已登记来源未确认月卡回报、体力刷新效率、Starine 制造用途或物品永久绝版，因此本页不对这些购买作排名。',
          '按自己的目標比較介面顯示的幣種、價格、限購、有效期與道具效果。已登記來源未確認月卡回報、體力刷新效率、Starine 製造用途或物品永久絕版，因此本頁不對這些購買作排名。'
        ),
      },
      {
        t: 'quote',
        c: text(
          'Sources: official September 23 and October 15 announcements and the official probability disclosure. Shop values and individual reward delivery have not been independently tested.',
          '来源：官方 9 月 23 日与 10 月 15 日公告及官方概率公示。未独立实测商店价格或个别账号奖励到账。',
          '來源：官方 9 月 23 日與 10 月 15 日公告及官方機率公示。未獨立實測商店價格或個別帳號獎勵到帳。'
        ),
      },
    ],
  };
}

function prismanaPotentialGuide(locale: string): LaunchGuide {
  const text = (en: string, hans: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  return {
    title: text(
      'Aniimo Prismana, Sparkling Hues & Potential: Facts',
      'Aniimo Prismana、闪光色彩与潜能：已知信息',
      'Aniimo Prismana、閃光色彩與潛能：已知資訊'
    ),
    subtitle: text(
      'Separate official morphology records, Sparkling style probabilities and planned Hue and Irisalis Potential changes.',
      '区分官方形态记录、Sparkling 样式概率，以及色彩切换与 Irisalis 潜能调整计划。',
      '區分官方形態記錄、Sparkling 樣式機率，以及色彩切換與 Irisalis 潛能調整計畫。'
    ),
    tag: text('Forms & Potential', '形态与潜能', '形態與潛能'),
    lead: text(
      'A Prismana Form label in the official Wiki does not establish maximum stats or a breeding outcome. Dev Dispatch Vol. 1 announces specific Hue and Irisalis changes; it is not a complete Potential distribution or upgrade guide.',
      '官方 Wiki 的 Prismana Form 标签不能证明满属性或繁育结果。Dev Dispatch Vol. 1 公布了特定色彩与 Irisalis 调整计划，并非完整潜能分布或养成指南。',
      '官方 Wiki 的 Prismana Form 標籤不能證明滿屬性或繁育結果。Dev Dispatch Vol. 1 公布了特定色彩與 Irisalis 調整計畫，並非完整潛能分布或養成指南。'
    ),
    body: [
      ...roadmapChecksBlocks(locale),
      {
        t: 'h',
        c: text(
          'Does Prismana guarantee perfect Potential?',
          'Prismana 能保证满潜能吗？',
          'Prismana 能保證滿潛能嗎？'
        ),
      },
      {
        t: 'p',
        c: text(
          'No such guarantee is established by the registered Wiki snapshot. It records morphology labels, not a complete stat distribution, fixed-form rule or universal Potential tier system. Check the individual in-game record rather than inferring combat strength from appearance.',
          '已登记的 Wiki 快照没有提供这种保证；它记录形态标签，未公布完整属性分布、形态固定规则或通用潜能档位体系。请核对游戏内个体数据，不能从外观推断战斗强度。',
          '已登記的 Wiki 快照沒有提供這種保證；它記錄形態標籤，未公布完整屬性分布、形態固定規則或通用潛能檔位體系。請核對遊戲內個體資料，不能從外觀推斷戰鬥強度。'
        ),
      },
      {
        t: 'h',
        c: text(
          'What Hue change was announced?',
          '官方公布了哪项色彩调整？',
          '官方公布了哪項色彩調整？'
        ),
      },
      {
        t: 'p',
        c: text(
          'Dev Dispatch Vol. 1 plans free switching between Sparkling Hues already unlocked for a Sparkling Prismana Aniimo, including its original Prismana Hue. This is not a promise that any desired new Hue can be selected or that the feature is already live.',
          'Dev Dispatch Vol. 1 计划允许 Sparkling Prismana 伊莫在已解锁色彩之间自由切换，包括原版 Prismana Hue。这不代表可以任意选择尚未解锁的新色彩，也不证明功能已经实装。',
          'Dev Dispatch Vol. 1 計畫允許 Sparkling Prismana 伊莫在已解鎖色彩之間自由切換，包括原版 Prismana Hue。這不代表可以任意選擇尚未解鎖的新色彩，也不證明功能已經實裝。'
        ),
      },
      {
        t: 'h',
        c: text(
          'Which Irisalis Potential values were announced?',
          'Irisalis 公布了哪些潜能值？',
          'Irisalis 公布了哪些潛能值？'
        ),
      },
      {
        t: 'table',
        head: [text('Stat', '属性', '屬性'), text('Planned value', '计划值', '計畫值')],
        rows: [
          ['ATK', '10'],
          ['REGEN', '10'],
          ['HP', '5'],
          ['BREAK', '5'],
          ['M.DEF', '5'],
          ['P.DEF', '5'],
        ],
      },
      {
        t: 'p',
        c: text(
          'The announcement plans to replace random Irisalis Potential with those fixed values and convert excess Potential into Starcryst Essence. Exact conversion rules and amounts require the version notice and in-game mail; do not apply this Irisalis-specific plan to every Aniimo.',
          '公告计划将 Irisalis 随机潜能改为上述固定值，并将超出部分转为 Starcryst Essence。具体换算规则与数量以版本公告和游戏内邮件为准；不能将 Irisalis 专属计划推广到所有伊莫。',
          '公告計畫將 Irisalis 隨機潛能改為上述固定值，並將超出部分轉為 Starcryst Essence。具體換算規則與數量以版本公告和遊戲內郵件為準；不能將 Irisalis 專屬計畫推廣到所有伊莫。'
        ),
      },
      {
        t: 'quote',
        c: text(
          'Sources: official Wiki morphology snapshot and Dev Dispatch Vol. 1. No independent breeding, Potential reroll or current-client feature test is claimed.',
          '来源：官方 Wiki 形态快照与 Dev Dispatch Vol. 1；本站未独立实测繁育、潜能洗练或当前客户端的计划功能。',
          '來源：官方 Wiki 形態快照與 Dev Dispatch Vol. 1；本站未獨立實測繁育、潛能洗練或目前客戶端的計畫功能。'
        ),
      },
    ],
  };
}

function controllerOptimizationGuide(locale: string): LaunchGuide {
  const guide = controllerGuide(locale);
  const text = (en: string, hans: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  return {
    ...guide,
    title: text(
      'Aniimo Controller & Steam Deck Troubleshooting',
      'Aniimo 手柄与 Steam Deck 排查指南',
      'Aniimo 手柄與 Steam Deck 排查指南'
    ),
    subtitle: text(
      'Official controller troubleshooting and a community Proton workaround; Steam Deck performance settings remain untested.',
      '官方手柄排查与社区 Proton 临时办法；Steam Deck 性能设置尚未实测。',
      '官方手柄排查與社群 Proton 臨時辦法；Steam Deck 效能設定尚未實測。'
    ),
    body: [
      ...october15PatchBlocks(locale, 'aniimo-language-controller-support'),
      ...guide.body,
      {
        t: 'h',
        c: text(
          'Are there tested Steam Deck frame-rate, TDP or battery targets?',
          '有实测的 Steam Deck 帧率、TDP 或续航目标吗？',
          '有實測的 Steam Deck 畫格率、TDP 或續航目標嗎？'
        ),
      },
      {
        t: 'p',
        c: text(
          'AniimoDex has no reproducible Steam Deck benchmark for these settings. The cited FAQ does not establish 40/45 FPS, 11–12 W, a 2.5-hour battery result or an Experimental Proton recommendation. Keep device model, game version and test conditions with any measured result; no universal performance profile is confirmed here.',
          '本站没有可复现的 Steam Deck 参数测试。所引 FAQ 未确认 40/45 FPS、11–12 W、2.5 小时续航或 Experimental Proton 推荐。实测结果需附设备型号、游戏版本及测试条件；本页没有确认通用性能配置。',
          '本站沒有可重現的 Steam Deck 參數測試。所引 FAQ 未確認 40/45 FPS、11–12 W、2.5 小時續航或 Experimental Proton 推薦。實測結果需附裝置型號、遊戲版本及測試條件；本頁沒有確認通用效能設定。'
        ),
      },
    ],
  };
}

function localized(locale: string, guide: LaunchGuide): LaunchGuide {
  if (locale === 'en') return guide;
  const traditional = locale === 'zh-Hant';
  if (guide === english['aniimo-harvest-gathering-farm-guide'])
    return harvestGatheringGuide(locale);
  if (guide === english['aniimo-currencies-and-shops']) return currenciesGuide(locale);
  if (guide === english['aniimo-prismana-potential-breeding-guide'])
    return prismanaPotentialGuide(locale);
  if (guide === english['aniimo-controller-steam-deck-optimization'])
    return controllerOptimizationGuide(locale);
  if (guide === english['aniimo-language-controller-support']) return controllerGuide(locale);
  if (guide === english['aniimo-egg-heist']) {
    return traditional
      ? {
          title: 'Aniimo Egg Heist 攻略：混沌模式、掉落與影之閃耀機率',
          subtitle: '整理官方三人 PVEVP 規則、混沌模式條件、9 月 30 日修正與影之閃耀機率。',
          tag: 'Egg Heist',
          lead: 'Egg Heist 是三人即時 PVEVP 活動。官方已確認隊伍形式、混沌模式條件、閃耀機率與 9 月 30 日多項修正，但尚未公布完整地圖輪替、精確掉落率或通用最佳路線。',
          body: [
            { t: 'h', c: '目前官方 Egg Heist 狀態' },
            {
              t: 'table',
              head: ['主題', '官方狀態'],
              rows: [
                ['隊伍形式', '三人即時 PVEVP'],
                ['混沌模式', '需 Elite Egg Seeker Tier IV 與 Chaos Ticket'],
                ['混沌獎勵', 'Prismana 蛋與 glazed-quality 收藏品機率較高；未公布精確數值'],
                ['9 月 30 日補丁', '新增 Erlath，修正 Sanctum 入口缺失與 Stellarys 控制免疫問題'],
                ['Stellarys Starine', '混沌難度掉落率提高；未公布調整前後數值'],
              ],
            },
            { t: 'h', c: 'Egg Heist 蛋有什麼特殊？' },
            {
              t: 'table',
              head: ['閃耀立方使用對象', '普通', '炫彩', '影之'],
              rows: [
                ['Egg Heist 蛋', '99%', '0%', '1%'],
                ['非 Egg Heist 蛋', '99%', '1%', '0%'],
              ],
            },
            {
              t: 'p',
              c: '官方機率表只說明使用對應道具後的閃耀樣式結果，不保證孵出特定伊莫，也未證明影之樣式改變數值或公布 Alpha Egg 機率。',
            },
            { t: 'h', c: '進場前應確認什麼？' },
            { t: 'li', c: '查看遊戲內活動介面的難度、票券條件和當期獎勵預覽。' },
            { t: 'li', c: '確認三名玩家使用相容客戶端版本和伺服器地區。' },
            { t: 'li', c: '社群地圖只能作為導航參考，不能證明完整輪替或掉落率。' },
            { t: 'li', c: '討論掉落率時需記錄版本、難度與樣本數。' },
            { t: 'h', c: '哪些內容仍未核驗？' },
            {
              t: 'p',
              c: '在沒有目前官方規則或可重現的版本化測試前，AniimoDex 不發布最快路線、保證 Alpha Egg、精確收藏品機率、固定地圖輪替、最佳隊伍或通用戰術。',
            },
            {
              t: 'quote',
              c: '官方來源最後核驗：2026 年 10 月 4 日。官方事實與社群路線討論分開標示。',
            },
          ],
        }
      : {
          title: 'Aniimo Egg Heist 攻略：混沌模式、掉落与影之闪耀概率',
          subtitle: '整理官方三人 PVEVP 规则、混沌模式条件、9 月 30 日修复与影之闪耀概率。',
          tag: 'Egg Heist',
          lead: 'Egg Heist 是三人实时 PVEVP 活动。官方已确认队伍形式、混沌模式条件、闪耀概率与 9 月 30 日多项修复，但尚未公布完整地图轮换、精确掉落率或通用最佳路线。',
          body: [
            { t: 'h', c: '当前官方 Egg Heist 状态' },
            {
              t: 'table',
              head: ['主题', '官方状态'],
              rows: [
                ['队伍形式', '三人实时 PVEVP'],
                ['混沌模式', '需 Elite Egg Seeker Tier IV 与 Chaos Ticket'],
                ['混沌奖励', 'Prismana 蛋与 glazed-quality 收藏品概率较高；未公布精确数值'],
                ['9 月 30 日补丁', '新增 Erlath，修复 Sanctum 入口缺失与 Stellarys 控制免疫问题'],
                ['Stellarys Starine', '混沌难度掉落率提高；未公布调整前后数值'],
              ],
            },
            { t: 'h', c: 'Egg Heist 蛋有什么特殊？' },
            {
              t: 'table',
              head: ['闪耀立方使用对象', '普通', '炫彩', '影之'],
              rows: [
                ['Egg Heist 蛋', '99%', '0%', '1%'],
                ['非 Egg Heist 蛋', '99%', '1%', '0%'],
              ],
            },
            {
              t: 'p',
              c: '官方概率表只说明使用对应道具后的闪耀样式结果，不保证孵出特定伊莫，也未证明影之样式改变数值或公布 Alpha Egg 概率。',
            },
            { t: 'h', c: '进场前应确认什么？' },
            { t: 'li', c: '查看游戏内活动界面的难度、票券条件和当期奖励预览。' },
            { t: 'li', c: '确认三名玩家使用兼容客户端版本和服务器地区。' },
            { t: 'li', c: '社区地图只能作为导航参考，不能证明完整轮换或掉落率。' },
            { t: 'li', c: '讨论掉落率时需记录版本、难度与样本数。' },
            { t: 'h', c: '哪些内容仍未核验？' },
            {
              t: 'p',
              c: '在没有当前官方规则或可复现的版本化测试前，AniimoDex 不发布最快路线、保证 Alpha Egg、精确收藏品概率、固定地图轮换、最佳队伍或通用战术。',
            },
            {
              t: 'quote',
              c: '官方来源最后核验：2026 年 10 月 4 日。官方事实与社区路线讨论分开标示。',
            },
          ],
        };
  }
  if (guide === english['aniimo-rv-homeland-guide']) {
    return traditional
      ? {
          title: 'Aniimo RV 與家園指南：建造、生產與已知問題',
          subtitle: '整理家園與 RV 的官方功能、1.1 操作改善及已確認的手機模型修正。',
          tag: 'RV 與家園',
          lead: 'Aniimo 包含家園玩法和 RV 進度，但官方公開來源尚未提供完整逐級生產表或最佳建造順序。本頁記錄已確認功能，並與目前社群問題報告分開。',
          body: [
            { t: 'h', c: '家園與 RV 有哪些官方確認內容？' },
            {
              t: 'table',
              head: ['功能', '核驗狀態'],
              rows: [
                ['家園玩法', '官網將其列為首發福利與進度內容之一'],
                ['家園快捷入口', '1.1 版本新增'],
                ['控制器導覽', '1.1 版本改善家園控制器操作'],
                ['建造放置', '1.1 版本改善建造吸附顯示'],
                ['手機家園模型缺失', '9 月 30 日官方補丁標示已修正'],
              ],
            },
            { t: 'h', c: '哪些內容尚未核驗？' },
            {
              t: 'table',
              head: ['玩家問題', 'AniimoDex 狀態'],
              rows: [
                ['最佳 RV 升級順序', '尚無已登記官方完整表格'],
                ['最佳生產建築優先級', '官方未公布推薦'],
                ['屋頂與布局限制', '尚無完整公開規格'],
                ['生產或裝飾消失', '除非官方確認，否則僅屬社群問題報告'],
                ['每棟建築的優先佇列', '社群功能建議，不是目前已確認功能'],
              ],
            },
            { t: 'h', c: '家園顯示異常的安全排查' },
            { t: 'li', c: '透過官方啟動器或商店更新，並記錄客戶端版本。' },
            { t: 'li', c: '先離開再進入家園，不要立刻重建或刪除結構。' },
            { t: 'li', c: '以截圖或影片記錄 RV 等級、平台、伺服器、布局與缺失物件。' },
            { t: 'li', c: '官方支援確認前，不要花費資源重買可能只是未顯示的物件。' },
            {
              t: 'quote',
              c: '官方來源最後核驗：2026 年 10 月 4 日。完整進度與生產表只會使用官方規則或有文件記錄的目前版本實測。',
            },
          ],
        }
      : {
          title: 'Aniimo RV 与家园指南：建造、生产与已知问题',
          subtitle: '整理家园与 RV 的官方功能、1.1 操作改善及已确认的手机模型修复。',
          tag: 'RV 与家园',
          lead: 'Aniimo 包含家园玩法和 RV 进度，但官方公开来源尚未提供完整逐级生产表或最佳建造顺序。本页记录已确认功能，并与当前社区问题报告分开。',
          body: [
            { t: 'h', c: '家园与 RV 有哪些官方确认内容？' },
            {
              t: 'table',
              head: ['功能', '核验状态'],
              rows: [
                ['家园玩法', '官网将其列为首发福利与进度内容之一'],
                ['家园快捷入口', '1.1 版本新增'],
                ['手柄导航', '1.1 版本改善家园手柄操作'],
                ['建造放置', '1.1 版本改善建造吸附显示'],
                ['手机家园模型缺失', '9 月 30 日官方补丁标示已修复'],
              ],
            },
            { t: 'h', c: '哪些内容尚未核验？' },
            {
              t: 'table',
              head: ['玩家问题', 'AniimoDex 状态'],
              rows: [
                ['最佳 RV 升级顺序', '尚无已登记官方完整表格'],
                ['最佳生产建筑优先级', '官方未公布推荐'],
                ['屋顶与布局限制', '尚无完整公开规格'],
                ['生产或装饰消失', '除非官方确认，否则仅属社区问题报告'],
                ['每栋建筑的优先队列', '社区功能建议，不是当前已确认功能'],
              ],
            },
            { t: 'h', c: '家园显示异常的安全排查' },
            { t: 'li', c: '通过官方启动器或商店更新，并记录客户端版本。' },
            { t: 'li', c: '先离开再进入家园，不要立即重建或删除结构。' },
            { t: 'li', c: '以截图或视频记录 RV 等级、平台、服务器、布局与缺失物件。' },
            { t: 'li', c: '官方支持确认前，不要花费资源重买可能只是未显示的物件。' },
            {
              t: 'quote',
              c: '官方来源最后核验：2026 年 10 月 4 日。完整进度与生产表只会使用官方规则或有文件记录的当前版本实测。',
            },
          ],
        };
  }
  if (guide === english['aniimo-dev-dispatch-roadmap']) {
    return traditional
      ? {
          title: 'Aniimo 開發者答疑：Irisalis 潛能、閃耀色彩與帳號重綁',
          subtitle:
            '整理官方對閃耀色彩切換、Irisalis 潛能、傳說 Aniipod、手機效能與 Steam、PSN、Xbox 重綁的答覆。',
          tag: '開發者更新',
          lead: 'Aniimo Dev Dispatch Vol. 1 回應了多個玩家集中反映的問題。這些是官方公布的計畫和支援流程，但公告本身不代表每項遊戲改動已在目前客戶端生效。',
          body: [
            ...roadmapChecksBlocks(locale),
            { t: 'h', c: '10月1日計畫與後續公告狀態' },
            {
              t: 'table',
              head: ['主題', '開發者公布內容', '目前證據邊界'],
              rows: [
                [
                  '閃耀色彩',
                  '可在已解鎖色彩間切換，包括原始 Prismana Hue',
                  '10月29日公告已列消耗 Credits 的 Hue Swap；解鎖仍限個體。',
                ],
                ['Irisalis 潛能', '未來改為固定潛能值', '規劃中；尚未獨立確認目前客戶端已生效'],
                [
                  '既有 Irisalis 補償',
                  '高於固定值的潛能轉為 Starcryst Essence',
                  '未公布換算規則與數量',
                ],
                [
                  '傳說 Aniipod',
                  '規劃可用於既有 Sparkling Aniimo，取代原 Aniipod 並給予專屬效果',
                  '10月29日公告已列替換；不改變 Acquired Potential；排除 Irisalis、Helion、Lunara。',
                ],
                ['手機效能', '專門團隊處理卡頓與過熱', '未公布 ETA、裝置清單或量測結果'],
                ['客服', '正在改善團隊、系統與流程', '未承諾回覆時間'],
              ],
            },
            { t: 'h', c: 'Irisalis 固定潛能是多少？' },
            {
              t: 'table',
              head: ['屬性', '公布數值'],
              rows: [
                ['ATK', '10'],
                ['REGEN', '10'],
                ['HP', '5'],
                ['BREAK', '5'],
                ['M.DEF', '5'],
                ['P.DEF', '5'],
              ],
            },
            {
              t: 'p',
              c: '官方表示，既有潛能超過上述數值的部分將轉為 Starcryst Essence。詳細規則尚未公布，不應自行估算補償數量。',
            },
            { t: 'h', c: '如何申請 Steam、PSN 或 Xbox 帳號重綁？' },
            {
              t: 'p',
              c: '依官方流程進入 Customer Support > Quick Support Links > Account Issues > Steam Relink (PSN/Xbox)。工單需提供平台 ID、目前 UID 與綁定信箱、要解除的 UID，以及該 UID 綁定的平台。',
            },
            { t: 'li', c: 'UID 不符或進度缺失時，不要以解除綁定試修、覆蓋角色或建立替代進度。主動解除綁定請先讀上方11月5日 Steam／Epic 入口說明。' },
            { t: 'li', c: '客服確認前保留截圖與平台收據。' },
            { t: 'li', c: '重綁流程不等於官方確認通用跨平台存檔、購買或貨幣轉移。' },
            {
              t: 'quote',
              c: '10月1日開發者答疑於2026年10月4日核對；10月29日更新公告於11月1日核對。上文區分後續公告規則與未確認計畫，未實測客戶端實裝或補償到帳。',
            },
          ],
        }
      : {
          title: 'Aniimo 开发者答疑：Irisalis 潜能、闪耀色彩与账号重绑',
          subtitle:
            '整理官方对闪耀色彩切换、Irisalis 潜能、传奇 Aniipod、手机性能与 Steam、PSN、Xbox 重绑的答复。',
          tag: '开发者更新',
          lead: 'Aniimo Dev Dispatch Vol. 1 回应了多个玩家集中反馈的问题。这些是官方公布的计划和支持流程，但公告本身不代表每项游戏改动已在当前客户端生效。',
          body: [
            ...roadmapChecksBlocks(locale),
            { t: 'h', c: '10月1日计划与后续公告状态' },
            {
              t: 'table',
              head: ['主题', '开发者公布内容', '当前证据边界'],
              rows: [
                [
                  '闪耀色彩',
                  '可在已解锁色彩间切换，包括原始 Prismana Hue',
                  '10月29日公告已列消耗 Credits 的 Hue Swap；解锁仍限个体。',
                ],
                ['Irisalis 潜能', '未来改为固定潜能值', '计划中；尚未独立确认当前客户端已生效'],
                [
                  '现有 Irisalis 补偿',
                  '高于固定值的潜能转为 Starcryst Essence',
                  '未公布换算规则与数量',
                ],
                [
                  '传奇 Aniipod',
                  '计划可用于现有 Sparkling Aniimo，替换原 Aniipod 并给予专属效果',
                  '10月29日公告已列替换；不改变 Acquired Potential；排除 Irisalis、Helion、Lunara。',
                ],
                ['手机性能', '专门团队处理卡顿与过热', '未公布 ETA、设备清单或测量结果'],
                ['客服', '正在改善团队、系统与流程', '未承诺回复时间'],
              ],
            },
            { t: 'h', c: 'Irisalis 固定潜能是多少？' },
            {
              t: 'table',
              head: ['属性', '公布数值'],
              rows: [
                ['ATK', '10'],
                ['REGEN', '10'],
                ['HP', '5'],
                ['BREAK', '5'],
                ['M.DEF', '5'],
                ['P.DEF', '5'],
              ],
            },
            {
              t: 'p',
              c: '官方表示，现有潜能超过上述数值的部分将转为 Starcryst Essence。详细规则尚未公布，不应自行估算补偿数量。',
            },
            { t: 'h', c: '如何申请 Steam、PSN 或 Xbox 账号重绑？' },
            {
              t: 'p',
              c: '按官方流程进入 Customer Support > Quick Support Links > Account Issues > Steam Relink (PSN/Xbox)。工单需提供平台 ID、当前 UID 与绑定邮箱、要解除的 UID，以及该 UID 绑定的平台。',
            },
            { t: 'li', c: 'UID 不符或进度缺失时，不要以解绑试修、覆盖角色或创建替代进度。主动解绑请先读上方11月5日 Steam／Epic 入口说明。' },
            { t: 'li', c: '客服确认前保留截图与平台收据。' },
            { t: 'li', c: '重绑流程不等于官方确认通用跨平台存档、购买或货币转移。' },
            {
              t: 'quote',
              c: '10月1日开发者答疑于2026年10月4日核对；10月29日更新公告于11月1日核对。上文区分后续公告规则与未确认计划，未实测客户端实装或补偿到账。',
            },
          ],
        };
  }
  if (guide === english['aniimo-launch-checklist-known-issues']) {
    return traditional
      ? {
          title: 'Aniimo 伊莫已知問題：登入、閃退、進度與連線',
          subtitle: '區分已核驗平台資訊、安全排查步驟與尚未證實的問題報告。',
          tag: '已知問題',
          lead: '當 Aniimo 無法啟動、連線或正確保存進度時，請從這裡開始。AniimoDex 不會把單一貼文寫成已確認 Bug；下列每個分類都說明目前可核驗的資訊、安全排查方式與仍缺少的證據。',
          body: [
            ...supportFaqBlocks(locale),
            { t: 'h', c: '平台可玩狀態的歷史核驗記錄' },
            {
              t: 'table',
              head: ['平台', '已核驗狀態', '核驗日期'],
              rows: [
                ['官方 PC 啟動器', '官網可下載', '9 月 18 日'],
                ['Steam', 'Windows 版已發行並免費遊玩', '9 月 16 日'],
                ['Xbox Series X|S', '免費本體與取得操作已開放', '9 月 16 日'],
                ['PS5', '公布的發行時間已過；可用性可能因地區商店而異', '9 月 14 日'],
                ['iPhone / iPad', '中國區 App Store 已上線；其他地區可能不同', '9 月 23 日'],
                ['Android', '美國區 Google Play 已顯示安裝；可用性可能不同', '9 月 22 日'],
              ],
            },
            { t: 'h', c: '官方列出的問題與處理方式' },
            {
              t: 'table',
              head: ['問題', '影響範圍', '官方處理方式或狀態'],
              rows: [
                ['郵件領取獎勵異常', '部分玩家', '官方已列出問題；請查看遊戲內郵箱和最新公告'],
                [
                  '「星星與騎士」支線卡死',
                  '部分 Android 裝置',
                  '切換效能模式或關閉陰影，也可用右上角選項跳過劇情',
                ],
                ['「月輝狐」地面特效異常', '部分情況', '官方已確認；未公布玩家處理方式'],
                ['「聯結無界」獎勵無法點擊', '活動獎勵畫面', '點擊左側空白區域領取'],
                [
                  'PC 轉手機後無法領取「聯結無界」獎勵',
                  'PC 後立即手機登入',
                  '重新登入一次即可恢復領取',
                ],
                ['手機進入家園出現方塊或描邊', '手機家園入口', '官方標示已修正'],
              ],
            },
            { t: 'h', c: '9 月 29 日歷史補丁' },
            {
              t: 'p',
              c: "1.0.3616231.0 補丁修正 Irisalis 在使用 Transmog 切換至指定 Super Operation: Egg Heist 樣式後，模型貼圖變模糊的問題；也更新 Legendary Aniipod: Irisalis 的取得通知圖示，以及 Windchaser's Departure 的展示影片和圖片，使其與遊戲內效果一致。該補丁未公布上方其他問題的通用新修正方式。",
            },
            { t: 'h', c: '登入、伺服器或連線問題' },
            {
              t: 'p',
              c: '官方 1.1 公告稱維護後伺服器已開放，較早的官方補丁也確認過頻繁斷線與重新連線。請先確認地區與伺服器、重啟官方客戶端並記錄完整錯誤訊息，再考慮重新安裝。單純重新連線不代表進度已被刪除。',
            },
            { t: 'h', c: '遊戲無法啟動、閃退或效能不佳' },
            {
              t: 'p',
              c: '官方補丁列出黑屏與紅屏問題。黑屏時，更新顯示卡驅動、在 DX11 和 DX12 間切換，並在登入畫面關閉 DLSS 和畫格生成；紅屏暫可切換到效能模式。請先對照官方配置與可用空間，不要修改遊戲檔案或使用第三方工具。',
            },
            { t: 'h', c: '任務或進度疑似卡住' },
            {
              t: 'p',
              c: '針對 Android「星星與騎士」支線，官方建議切換效能模式、關閉陰影，或以右上角選項跳過劇情。其他任務目前沒有官方通用安全跳過方式；不要因單一報告刪除角色或覆蓋存檔。',
            },
            { t: 'h', c: '多人或跨平台無法使用' },
            {
              t: 'p',
              c: 'Steam 列出跨平台多人，但目前的官方來源沒有說明每一種平台組合、活動、帳號連結步驟或跨平台存檔規則。請先確認雙方遊戲版本與活動相容，不要立即將邀請失敗寫成全域 Bug。',
            },
            { t: 'h', c: '存檔、帳號或購買進度不正確' },
            {
              t: 'p',
              c: '跨平台存檔、進度共享與付費轉移尚未在已登記官方來源中完整說明。在確認平台收據、伺服器、帳號與角色前，請勿解除帳號連結或重複購買；請參考「進度與帳號安全」頁先保留證據，再聯絡官方支援。',
            },
            { t: 'h', c: '什麼才算已確認的問題？' },
            {
              t: 'table',
              head: ['證據', 'AniimoDex 標記'],
              rows: [
                ['官方公告或補丁說明', '官方確認'],
                ['附版本、平台與步驟的可重複測試', '已重現測試'],
                ['多篇社群報告但無可重現證據', '僅社群報告'],
                ['單一貼文、截圖或搜尋摘要', '不列為已確認問題'],
              ],
            },
            {
              t: 'quote',
              c: '內容最後檢查：2026 年 9 月 30 日。有效的問題報告應包含平台、地區、伺服器、版本、時間、完整錯誤與重現步驟。',
            },
          ],
        }
      : {
          title: 'Aniimo 伊莫已知问题：登录、闪退、进度与联机',
          subtitle: '区分已核验平台信息、安全排查步骤与尚未证实的问题报告。',
          tag: '已知问题',
          lead: '当 Aniimo 无法启动、联机或正确保存进度时，请从这里开始。AniimoDex 不会把单一帖子写成已确认 Bug；下列每个分类都说明目前可核验的信息、安全排查方式与仍缺少的证据。',
          body: [
            ...supportFaqBlocks(locale),
            { t: 'h', c: '平台可玩状态的历史核验记录' },
            {
              t: 'table',
              head: ['平台', '已核验状态', '核验日期'],
              rows: [
                ['官方 PC 启动器', '官网可下载', '9 月 18 日'],
                ['Steam', 'Windows 版已发行并免费游玩', '9 月 16 日'],
                ['Xbox Series X|S', '免费本体与获取操作已开放', '9 月 16 日'],
                ['PS5', '公布的发行时间已过；可用性可能因地区商店而异', '9 月 14 日'],
                ['iPhone / iPad', '中国区 App Store 已上线；其他地区可能不同', '9 月 23 日'],
                ['Android', '美国区 Google Play 已显示安装；可用性可能不同', '9 月 22 日'],
              ],
            },
            { t: 'h', c: '官方列出的问题与处理方式' },
            {
              t: 'table',
              head: ['问题', '影响范围', '官方处理方式或状态'],
              rows: [
                ['邮件领取奖励异常', '部分玩家', '官方已列出问题；请查看游戏内邮箱和最新公告'],
                [
                  '“星星与骑士”支线卡死',
                  '部分 Android 设备',
                  '切换性能模式或关闭阴影，也可用右上角选项跳过剧情',
                ],
                ['“月辉狐”地面特效异常', '部分情况', '官方已确认；未公布玩家处理方式'],
                ['“联结无界”奖励无法点击', '活动奖励界面', '点击左侧空白区域领取'],
                [
                  'PC 转手机后无法领取“联结无界”奖励',
                  'PC 后立即手机登录',
                  '重新登录一次即可恢复领取',
                ],
                ['手机进入家园出现方块或描边', '手机家园入口', '官方标示已修复'],
              ],
            },
            { t: 'h', c: '9 月 29 日历史补丁' },
            {
              t: 'p',
              c: "1.0.3616231.0 补丁修复 Irisalis 在使用 Transmog 切换至指定 Super Operation: Egg Heist 样式后模型贴图变模糊的问题；也更新 Legendary Aniipod: Irisalis 的获取通知图标，以及 Windchaser's Departure 的展示视频和图片，使其与游戏内效果一致。该补丁未公布上方其他问题的通用新修复方式。",
            },
            { t: 'h', c: '登录、服务器或连接问题' },
            {
              t: 'p',
              c: '官方 1.1 公告称维护后服务器已开放，较早的官方补丁也确认过频繁断线与重新连接。请先确认地区与服务器、重启官方客户端并记录完整错误信息，再考虑重新安装。单纯重新连接不代表进度已被删除。',
            },
            { t: 'h', c: '游戏无法启动、闪退或性能不佳' },
            {
              t: 'p',
              c: '官方补丁列出黑屏与红屏问题。黑屏时，更新显卡驱动、在 DX11 和 DX12 间切换，并在登录画面关闭 DLSS 和帧生成；红屏暂可切换到性能模式。请先对照官方配置与可用空间，不要修改游戏文件或使用第三方工具。',
            },
            { t: 'h', c: '任务或进度疑似卡住' },
            {
              t: 'p',
              c: '针对 Android“星星与骑士”支线，官方建议切换性能模式、关闭阴影，或以右上角选项跳过剧情。其他任务目前没有官方通用安全跳过方式；不要因单一报告删除角色或覆盖存档。',
            },
            { t: 'h', c: '多人或跨平台无法使用' },
            {
              t: 'p',
              c: 'Steam 列出跨平台多人，但目前的官方来源没有说明每一种平台组合、活动、账号绑定步骤或跨平台存档规则。请先确认双方游戏版本与活动相容，不要立即将邀请失败写成全局 Bug。',
            },
            { t: 'h', c: '存档、账号或购买进度不正确' },
            {
              t: 'p',
              c: '跨平台存档、进度共享与付费转移尚未在已登记官方来源中完整说明。在确认平台收据、服务器、账号与角色前，请勿解除账号绑定或重复购买；请参考“进度与账号安全”页先保留证据，再联系官方支持。',
            },
            { t: 'h', c: '什么才算已确认的问题？' },
            {
              t: 'table',
              head: ['证据', 'AniimoDex 标记'],
              rows: [
                ['官方公告或补丁说明', '官方确认'],
                ['附版本、平台与步骤的可重复测试', '已重现测试'],
                ['多条社区报告但无可重现证据', '仅社区报告'],
                ['单一帖子、截图或搜索摘要', '不列为已确认问题'],
              ],
            },
            {
              t: 'quote',
              c: '内容最后检查：2026 年 9 月 30 日。有效的问题报告应包含平台、地区、服务器、版本、时间、完整错误与重现步骤。',
            },
          ],
        };
  }
  if (guide === english['aniimo-version-1-1-update']) {
    return traditional
      ? {
          title: 'Aniimo 1.1 版本更新：S1 活動、補償與新模式',
          subtitle:
            '整理 9 月 23 日官方更新：維護補償、行動端上線、Irisalis、Egg Heist 混沌模式與 S1 活動。',
          tag: '1.1 版本',
          lead: 'Aniimo 1.1 版本已於 2026 年 9 月 23 日完成維護。官方公告表示，伺服器在延遲 5 分鐘後已開放，並列出補償、行動端入口、S1 活動與新模式。',
          body: [
            { t: 'h', c: '目前伺服器與補償狀態' },
            {
              t: 'table',
              head: ['項目', '官方狀態'],
              rows: [
                ['伺服器', '9 月 23 日維護後已開放'],
                ['行動端', '1.1 更新後全球上線'],
                ['開服', '延遲 5 分鐘後開放'],
                ['維護補償', '輝石 ×500；1.1 前完成註冊的玩家'],
                ['延遲開服補償', '輝石 ×500'],
                ['已知問題補償', '閃耀立方 ×1'],
              ],
            },
            { t: 'h', c: "Windchaser's Departure 與 Irisalis" },
            {
              t: 'p',
              c: 'Irisalis 傳說旅程於 9 月 25 日 10:00 至 12 月 10 日 07:59（UTC+8）開放，需達 Student I。玩家可收集每週有限的 Iris Petals 製作對應 Legendary Aniipod。',
            },
            { t: 'h', c: '新玩法模式' },
            {
              t: 'table',
              head: ['模式', '時間與條件'],
              rows: [
                [
                  'Holo-Battle Interlink',
                  '每週四 04:00 至週一 03:59；Trailblazer I；4 人或 AI 隊友',
                ],
                [
                  'Egg Heist Chaos Mode',
                  '9 月 24 日 04:00 開放；需 Elite Egg Seeker Tier IV 及 Chaos Ticket',
                ],
              ],
            },
            { t: 'h', c: '限時活動時間表' },
            {
              t: 'table',
              head: ['活動', '官方時間（UTC+8）'],
              rows: [
                ['Glamour Star', '9/25 04:00 - 10/2 03:59'],
                ['Aniimo Discovery', '9/25 04:00 - 10/9 03:59'],
                ['Vein Abundance: Rosetower Woods', '9/28 04:00 - 10/5 03:59'],
                ['Vein Abundance: Berylline Vale', '10/5 04:00 - 10/12 03:59'],
                ['Journey Chronicles', '10/1 04:00 - 10/29 03:59'],
              ],
            },
            { t: 'h', c: '值得注意的便利性更新' },
            { t: 'li', c: '設定 > 音效 > 平衡新增主角語音開關。' },
            { t: 'li', c: 'Aniilog 暫時隱藏尚未取得的 Sparkling Forms。' },
            { t: 'li', c: 'Companion Mode 邀請不再需要與朋友面對面站立。' },
            { t: 'li', c: '家園介面新增快捷入口，並改善控制器導覽與建造吸附顯示。' },
            { t: 'h', c: '9 月 29 日後續補丁' },
            {
              t: 'p',
              c: "官方 1.0.3616231.0 補丁修正 Irisalis 在使用 Transmog 切換至指定 Super Operation: Egg Heist 樣式後模型貼圖變模糊的問題；並更新 Legendary Aniipod: Irisalis 的取得通知圖示，以及 Windchaser's Departure 的展示影片和圖片，使其與遊戲內效果一致。",
            },
            { t: 'h', c: '1.1 同步公告的問題處理方式' },
            {
              t: 'p',
              c: 'Android「星星與騎士」支線卡死時，可切換效能模式、關閉陰影，或以右上角選項跳過劇情。PC 轉手機後無法領取「聯結無界」獎勵時，官方建議重新登入一次。',
            },
            {
              t: 'quote',
              c: '官方來源最後核驗：2026 年 9 月 30 日。上述時間均使用 UTC+8；參與活動仍需滿足對應解鎖條件。',
            },
          ],
        }
      : {
          title: 'Aniimo 1.1 版本更新：S1 活动、补偿与新模式',
          subtitle:
            '整理 9 月 23 日官方更新：维护补偿、移动端上线、Irisalis、Egg Heist 混沌模式与 S1 活动。',
          tag: '1.1 版本',
          lead: 'Aniimo 1.1 版本已于 2026 年 9 月 23 日完成维护。官方公告表示，服务器在延迟 5 分钟后已开放，并列出补偿、移动端入口、S1 活动与新模式。',
          body: [
            { t: 'h', c: '当前服务器与补偿状态' },
            {
              t: 'table',
              head: ['项目', '官方状态'],
              rows: [
                ['服务器', '9 月 23 日维护后已开放'],
                ['移动端', '1.1 更新后全球上线'],
                ['开服', '延迟 5 分钟后开放'],
                ['维护补偿', '辉石 ×500；1.1 前完成注册的玩家'],
                ['延迟开服补偿', '辉石 ×500'],
                ['已知问题补偿', '闪耀立方 ×1'],
              ],
            },
            { t: 'h', c: "Windchaser's Departure 与 Irisalis" },
            {
              t: 'p',
              c: 'Irisalis 传说旅程于 9 月 25 日 10:00 至 12 月 10 日 07:59（UTC+8）开放，需达 Student I。玩家可收集每周有限的 Iris Petals 制作对应 Legendary Aniipod。',
            },
            { t: 'h', c: '新玩法模式' },
            {
              t: 'table',
              head: ['模式', '时间与条件'],
              rows: [
                [
                  'Holo-Battle Interlink',
                  '每周四 04:00 至周一 03:59；Trailblazer I；4 人或 AI 队友',
                ],
                [
                  'Egg Heist Chaos Mode',
                  '9 月 24 日 04:00 开放；需 Elite Egg Seeker Tier IV 及 Chaos Ticket',
                ],
              ],
            },
            { t: 'h', c: '限时活动时间表' },
            {
              t: 'table',
              head: ['活动', '官方时间（UTC+8）'],
              rows: [
                ['Glamour Star', '9/25 04:00 - 10/2 03:59'],
                ['Aniimo Discovery', '9/25 04:00 - 10/9 03:59'],
                ['Vein Abundance: Rosetower Woods', '9/28 04:00 - 10/5 03:59'],
                ['Vein Abundance: Berylline Vale', '10/5 04:00 - 10/12 03:59'],
                ['Journey Chronicles', '10/1 04:00 - 10/29 03:59'],
              ],
            },
            { t: 'h', c: '值得注意的便利性更新' },
            { t: 'li', c: '设置 > 音频 > 平衡新增主角语音开关。' },
            { t: 'li', c: 'Aniilog 暂时隐藏尚未获得的 Sparkling Forms。' },
            { t: 'li', c: 'Companion Mode 邀请不再需要与朋友面对面站立。' },
            { t: 'li', c: '家园界面新增快捷入口，并改善手柄导航与建造吸附显示。' },
            { t: 'h', c: '9 月 29 日后续补丁' },
            {
              t: 'p',
              c: "官方 1.0.3616231.0 补丁修复 Irisalis 在使用 Transmog 切换至指定 Super Operation: Egg Heist 样式后模型贴图变模糊的问题；并更新 Legendary Aniipod: Irisalis 的获取通知图标，以及 Windchaser's Departure 的展示视频和图片，使其与游戏内效果一致。",
            },
            { t: 'h', c: '1.1 同步公告的问题处理方式' },
            {
              t: 'p',
              c: 'Android“星星与骑士”支线卡死时，可切换性能模式、关闭阴影，或以右上角选项跳过剧情。PC 转手机后无法领取“联结无界”奖励时，官方建议重新登录一次。',
            },
            {
              t: 'quote',
              c: '官方来源最后核验：2026 年 9 月 30 日。上述时间均使用 UTC+8；参与活动仍需满足对应解锁条件。',
            },
          ],
        };
  }
  if (guide === english['aniimo-progress-account-safety']) {
    return traditional
      ? {
          title: 'Aniimo 進度與帳號安全：切換裝置前先做什麼',
          subtitle: '針對進度異常、換裝置與獎勵領取的可核驗檢查表，不假定跨平台存檔已支援。',
          tag: '帳號安全',
          lead: '官方曾處理進度遺失、獎勵領取和 PC 轉手機問題，但完整跨平台存檔與帳號轉移政策尚未公開。在換裝置、重裝或再次購買前，先保留證據並確認帳號、伺服器與角色。',
          body: [
            { t: 'h', c: 'Aniimo 進度看起來遺失時該怎麼做？' },
            {
              t: 'p',
              c: '先不要覆蓋原有角色、解除帳號連結、反覆重裝或補買。記錄平台、地區、伺服器、角色名稱、最後正常登入時間、遊戲版本與錯誤訊息，保留商店收據和截圖，再透過官方支援處理帳號個案。',
            },
            { t: 'h', c: '從 PC、主機或手機切換前' },
            {
              t: 'table',
              head: ['檢查項目', '原因'],
              rows: [
                ['帳號身分', '使用同一官方帳號，並先確認登入提示'],
                ['地區與伺服器', '不同地區或伺服器可能讓角色看起來不存在，不代表已被刪除'],
                ['角色選擇', '進入新手流程或建立新角色前，先確認原角色'],
                ['客戶端版本', '先透過官方啟動器或商店更新，再判斷同步問題'],
                ['購買紀錄', '保留商店收據；交付狀態不明時不要重複購買'],
              ],
            },
            { t: 'h', c: 'Aniimo 已官方確認跨平台存檔嗎？' },
            {
              t: 'p',
              c: '尚未。本站已登記官方來源沒有完整的跨平台存檔、進度共享或付費貨幣轉移矩陣。跨平台多人不代表存檔、獎勵、成就或購買一定能在 PC、主機與手機間轉移。',
            },
            { t: 'h', c: 'PC 轉手機後無法領獎，官方有什麼說明？' },
            {
              t: 'p',
              c: '9 月 23 日官方更新表示，先在 PC 登入又立刻在手機登入而無法領取「聯結無界」獎勵時，可重新登入一次。這只是獎勵領取處理方式，不等於已確認所有跨平台存檔或帳號轉移。',
            },
            { t: 'h', c: '遇到斷線、黑屏或紅屏怎麼辦？' },
            {
              t: 'p',
              c: '官方補丁確認過頻繁斷線與重新連線，以及黑屏、紅屏報告。黑屏時，更新顯示卡驅動、在 DX11 和 DX12 間切換，並在登入畫面關閉 DLSS 和畫格生成；紅屏暫時可切換到效能模式。這些步驟處理畫面與連線問題，不是帳號或進度復原保證。',
            },
            { t: 'h', c: '有效的支援回報應包含什麼？' },
            { t: 'li', c: '平台、商店帳號、地區、伺服器、角色名稱與遊戲版本' },
            { t: 'li', c: '問題開始時間、完整錯誤文字與可重現步驟' },
            { t: 'li', c: '截圖或影片；涉及獎勵或購買時附原始收據' },
            {
              t: 'quote',
              c: '官方來源最後核驗：2026 年 9 月 28 日。此頁不會宣稱某個操作必定恢復進度，因為處理結果取決於帳號個案與官方核驗。',
            },
          ],
        }
      : {
          title: 'Aniimo 进度与账号安全：切换设备前先做什么',
          subtitle: '针对进度异常、换设备与奖励领取的可核验检查表，不假定跨平台存档已支持。',
          tag: '账号安全',
          lead: '官方曾处理进度丢失、奖励领取和 PC 转手机问题，但完整跨平台存档与账号转移政策尚未公开。在换设备、重装或再次购买前，先保留证据并确认账号、服务器与角色。',
          body: [
            { t: 'h', c: 'Aniimo 进度看起来丢失时该怎么做？' },
            {
              t: 'p',
              c: '先不要覆盖原有角色、解除账号绑定、反复重装或补买。记录平台、地区、服务器、角色名称、最后正常登录时间、游戏版本与错误信息，保留商店收据和截图，再通过官方支持处理账号个案。',
            },
            { t: 'h', c: '从 PC、主机或手机切换前' },
            {
              t: 'table',
              head: ['检查项目', '原因'],
              rows: [
                ['账号身份', '使用同一官方账号，并先确认登录提示'],
                ['地区与服务器', '不同地区或服务器可能让角色看起来不存在，不代表已被删除'],
                ['角色选择', '进入新手流程或创建新角色前，先确认原角色'],
                ['客户端版本', '先通过官方启动器或商店更新，再判断同步问题'],
                ['购买记录', '保留商店收据；交付状态不明时不要重复购买'],
              ],
            },
            { t: 'h', c: 'Aniimo 已官方确认跨平台存档吗？' },
            {
              t: 'p',
              c: '尚未。本站已登记官方来源没有完整的跨平台存档、进度共享或付费货币转移矩阵。跨平台多人不代表存档、奖励、成就或购买一定能在 PC、主机与手机间转移。',
            },
            { t: 'h', c: 'PC 转手机后无法领奖，官方有什么说明？' },
            {
              t: 'p',
              c: '9 月 23 日官方更新表示，先在 PC 登录又立刻在手机登录而无法领取“联结无界”奖励时，可重新登录一次。这只是奖励领取处理方式，不等于已确认所有跨平台存档或账号转移。',
            },
            { t: 'h', c: '遇到断线、黑屏或红屏怎么办？' },
            {
              t: 'p',
              c: '官方补丁确认过频繁断线与重新连接，以及黑屏、红屏报告。黑屏时，更新显卡驱动、在 DX11 和 DX12 间切换，并在登录画面关闭 DLSS 和帧生成；红屏暂时可切换到性能模式。这些步骤处理画面与连接问题，不是账号或进度恢复保证。',
            },
            { t: 'h', c: '有效的支持回报应包含什么？' },
            { t: 'li', c: '平台、商店账号、地区、服务器、角色名称与游戏版本' },
            { t: 'li', c: '问题开始时间、完整错误文字与可重现步骤' },
            { t: 'li', c: '截图或视频；涉及奖励或购买时附原始收据' },
            {
              t: 'quote',
              c: '官方来源最后核验：2026 年 9 月 28 日。此页不会宣称某个操作必定恢复进度，因为处理结果取决于账号个案与官方核验。',
            },
          ],
        };
  }
  if (guide === english['aniimo-holo-battle-interlink']) {
    return traditional
      ? {
          title: 'Aniimo Holo-Battle Interlink 攻略：時間、隊伍與星級獎勵',
          subtitle: '整理 1.1 官方規則：每週開放時間、Trailblazer I 條件、路線、組隊與星級獎勵。',
          tag: '每週玩法',
          lead: 'Holo-Battle Interlink 是 Aniimo 1.1 新增的循環戰鬥玩法。官方已確認每週開放時間、解鎖條件、三條路線、4 人組隊選項與星級獎勵結構，但尚未公布最佳隊伍、路線強度或完整獎勵數值。',
          body: [
            { t: 'h', c: 'Holo-Battle Interlink 什麼時候開放？' },
            {
              t: 'table',
              head: ['項目', '官方狀態'],
              rows: [
                ['開放時間', '每週四 04:00 至週一 03:59（UTC+8）'],
                ['解鎖條件', '達到 Trailblazer I'],
                ['組隊方式', '4 人組隊或與 AI 隊友配對'],
                ['每期路線', '3 條不同路線'],
                ['重玩', '每條路線均可自由重玩'],
              ],
            },
            { t: 'h', c: 'Holo-Battle Interlink 是什麼玩法？' },
            {
              t: 'p',
              c: '官方將它描述為 Battle Art 模擬的 Alpha 遭遇戰，重現高威脅伊莫的歷史資料。每條路線都有不同 Alpha 與環境機制；開戰前可選擇伊莫陣容與增益效果，4 人合作時由隊長選擇增益。',
            },
            { t: 'h', c: '星級獎勵怎麼計算？' },
            {
              t: 'p',
              c: '系統分別記錄三條路線的最高星級，三條路線的合計星數會解鎖里程碑獎勵。協助其他玩家提升星級還可獲得 Support Rewards。星級獎勵與協助獎勵均每週重置。',
            },
            { t: 'h', c: '哪些內容官方尚未公布？' },
            {
              t: 'table',
              head: ['項目', 'AniimoDex 狀態'],
              rows: [
                ['最佳隊伍或配裝', '沒有可記錄的實測前不發布'],
                ['路線強度或傷害門檻', '官方公告未公布'],
                ['里程碑與協助獎勵的具體數值', '官方公告未公布'],
                ['當前 Alpha 清單', '請以遊戲內當期內容為準，不假定固定清單'],
              ],
            },
            { t: 'h', c: '參加前應確認什麼？' },
            { t: 'li', c: '確認已達 Trailblazer I，且 UTC+8 時間在每週開放窗口內' },
            { t: 'li', c: '選擇路線後查看當期顯示的環境機制' },
            { t: 'li', c: '合作時先確認隊長的增益選擇' },
            { t: 'li', c: '在每週重置前記錄各路線的最高星級' },
            {
              t: 'quote',
              c: '官方來源最後核驗：2026 年 9 月 28 日。時間使用 UTC+8；只有在官方公告或可重現的當前版本記錄存在時，才會補充當期細節。',
            },
          ],
        }
      : {
          title: 'Aniimo Holo-Battle Interlink 攻略：时间、队伍与星级奖励',
          subtitle: '整理 1.1 官方规则：每周开放时间、Trailblazer I 条件、路线、组队与星级奖励。',
          tag: '每周玩法',
          lead: 'Holo-Battle Interlink 是 Aniimo 1.1 新增的循环战斗玩法。官方已确认每周开放时间、解锁条件、三条路线、4 人组队选项与星级奖励结构，但尚未公布最佳队伍、路线强度或完整奖励数值。',
          body: [
            { t: 'h', c: 'Holo-Battle Interlink 什么时候开放？' },
            {
              t: 'table',
              head: ['项目', '官方状态'],
              rows: [
                ['开放时间', '每周四 04:00 至周一 03:59（UTC+8）'],
                ['解锁条件', '达到 Trailblazer I'],
                ['组队方式', '4 人组队或与 AI 队友匹配'],
                ['每期路线', '3 条不同路线'],
                ['重玩', '每条路线均可自由重玩'],
              ],
            },
            { t: 'h', c: 'Holo-Battle Interlink 是什么玩法？' },
            {
              t: 'p',
              c: '官方将它描述为 Battle Art 模拟的 Alpha 遭遇战，重现高威胁伊莫的历史资料。每条路线都有不同 Alpha 与环境机制；开战前可选择伊莫阵容与增益效果，4 人合作时由队长选择增益。',
            },
            { t: 'h', c: '星级奖励怎么计算？' },
            {
              t: 'p',
              c: '系统分别记录三条路线的最高星级，三条路线的合计星数会解锁里程碑奖励。协助其他玩家提升星级还可获得 Support Rewards。星级奖励与协助奖励均每周重置。',
            },
            { t: 'h', c: '哪些内容官方尚未公布？' },
            {
              t: 'table',
              head: ['项目', 'AniimoDex 状态'],
              rows: [
                ['最佳队伍或配装', '没有可记录的实测前不发布'],
                ['路线强度或伤害门槛', '官方公告未公布'],
                ['里程碑与协助奖励的具体数值', '官方公告未公布'],
                ['当前 Alpha 清单', '请以游戏内当期内容为准，不假定固定清单'],
              ],
            },
            { t: 'h', c: '参加前应确认什么？' },
            { t: 'li', c: '确认已达 Trailblazer I，且 UTC+8 时间在每周开放窗口内' },
            { t: 'li', c: '选择路线后查看当期显示的环境机制' },
            { t: 'li', c: '合作时先确认队长的增益选择' },
            { t: 'li', c: '在每周重置前记录各路线的最高星级' },
            {
              t: 'quote',
              c: '官方来源最后核验：2026 年 9 月 28 日。时间使用 UTC+8；只有在官方公告或可复现的当前版本记录存在时，才会补充当期细节。',
            },
          ],
        };
  }
  if (guide === english['aniimo-prismana-event-tracker']) {
    return traditional
      ? {
          title: 'Aniimo Prismana 活動追蹤：Melloblum 與 Waleetle 時間表',
          subtitle: '整理 1.1 官方虹彩形態活動時間、區域與解鎖條件，所有時間均為 UTC+8。',
          tag: '限時活動',
          lead: '10 月 13 日時間表狀態：魅樂薇與摩托郎的公告窗口均已結束，摩托郎截止為 10 月 12 日 03:59（UTC+8）。尚未核驗接檔活動；下文保留歷史來源核對日期，即時開放狀態請看遊戲內公告。',
          body: [
            { t: 'h', c: '10 月 11 日核對的官方 Prismana 活動時間表' },
            {
              t: 'table',
              head: ['活動時間（UTC+8）', '區域', '官方點名的 Prismana Form 伊莫', '參與條件'],
              rows: [
                [
                  '已結束：9/28 04:00 - 10/5 03:59',
                  '玫瑰塔林 / Rosetower Woods',
                  '魅樂薇 / Melloblum',
                  '達到 Student II',
                ],
                [
                  '10/5 04:00 - 10/12 03:59；到時截止',
                  '青石台 / Berylline Vale',
                  '摩托郎 / Waleetle',
                  '達到 Student II',
                ],
              ],
            },
            { t: 'h', c: '其他已公布的活動窗口' },
            {
              t: 'table',
              head: ['活動', '公告時間（UTC+8）', '條件 / 10 月 11 日核對狀態'],
              rows: [
                [
                  '旅途拾光 / Journey Chronicles',
                  '10/1 04:00 - 10/29 03:59',
                  'Student I；公告期內累計登入獎勵',
                ],
                [
                  '彩虹鳶尾傳奇旅途 / Irisalis',
                  '9/25 10:00 - 12/10 07:59',
                  'Student I；每週限量花瓣',
                ],
                ['華麗之星', '9/25 04:00 - 10/2 03:59', '已結束'],
                ['伊莫大發現', '9/25 04:00 - 10/9 03:59', '已結束；未使用的免費搜尋次數不累積'],
              ],
            },
            { t: 'h', c: 'Vein Abundance 是什麼？' },
            {
              t: 'p',
              c: '官方 1.1 公告表示，Vein 能量湧現時，指定區域會在限時內出現特別 Prismana Form 伊莫。公告列出上述時間、區域和主打伊莫，但未公布地圖座標、遇見頻率或保證捕獲結果。',
            },
            { t: 'h', c: '怎麼使用這張追蹤表？' },
            { t: 'li', c: '先確認目前 UTC+8 時間位於對應活動窗口內' },
            { t: 'li', c: '前往指定區域前先達到 Student II' },
            { t: 'li', c: '即時地圖標記或規則變動以遊戲內活動公告為準' },
            { t: 'li', c: '社群座標、刷取路線與機率說法在可重現前均視為未證實' },
            { t: 'h', c: '這和 Prismana、閃耀樣式有什麼不同？' },
            {
              t: 'p',
              c: '本頁追蹤的是限時活動中點名的 Prismana Form 伊莫。Prismana 形態與閃耀樣式在 AniimoDex 資料中是不同系統；活動出現不代表閃耀結果、數值變化或保證捕獲。',
            },
            { t: 'h', c: '活動結束後會怎樣？' },
            {
              t: 'p',
              c: '即使本靜態頁尚未更新，超過表列截止時間也應視為該窗口已結束。時間表是官方公告的日期記錄，不是即時監控，也不代表主打伊莫永久可取得；後續活動需新的已核驗官方公告。',
            },
            {
              t: 'quote',
              c: '活動來源最後核驗：2026 年 10 月 11 日。時間均為 UTC+8，依據 9 月 23 日 1.1 公告；此為時間表快照，不是實測即時開放狀態，請以截止時間和遊戲內公告為準。',
            },
          ],
        }
      : {
          title: 'Aniimo Prismana 活动追踪：Melloblum 与 Waleetle 时间表',
          subtitle: '整理 1.1 官方虹彩形态活动时间、区域与解锁条件，所有时间均为 UTC+8。',
          tag: '限时活动',
          lead: '10 月 13 日时间表状态：魅乐薇与摩托郎的公告窗口均已结束，摩托郎截止为 10 月 12 日 03:59（UTC+8）。尚未核验接档活动；下文保留历史来源核对日期，即时开放状态请看游戏内公告。',
          body: [
            { t: 'h', c: '10 月 11 日核对的官方 Prismana 活动时间表' },
            {
              t: 'table',
              head: ['活动时间（UTC+8）', '区域', '官方点名的 Prismana Form 伊莫', '参与条件'],
              rows: [
                [
                  '已结束：9/28 04:00 - 10/5 03:59',
                  '玫瑰塔林 / Rosetower Woods',
                  '魅乐薇 / Melloblum',
                  '达到 Student II',
                ],
                [
                  '10/5 04:00 - 10/12 03:59；到时截止',
                  '青石台 / Berylline Vale',
                  '摩托郎 / Waleetle',
                  '达到 Student II',
                ],
              ],
            },
            { t: 'h', c: '其他已公布的活动窗口' },
            {
              t: 'table',
              head: ['活动', '公告时间（UTC+8）', '条件 / 10 月 11 日核对状态'],
              rows: [
                [
                  '旅途拾光 / Journey Chronicles',
                  '10/1 04:00 - 10/29 03:59',
                  'Student I；公告期内累计登录奖励',
                ],
                [
                  '彩虹鸢尾传奇旅途 / Irisalis',
                  '9/25 10:00 - 12/10 07:59',
                  'Student I；每周限量花瓣',
                ],
                ['华丽之星', '9/25 04:00 - 10/2 03:59', '已结束'],
                ['伊莫大发现', '9/25 04:00 - 10/9 03:59', '已结束；未使用的免费搜索次数不累积'],
              ],
            },
            { t: 'h', c: 'Vein Abundance 是什么？' },
            {
              t: 'p',
              c: '官方 1.1 公告表示，Vein 能量涌现时，指定区域会在限时内出现特别 Prismana Form 伊莫。公告列出上述时间、区域和主打伊莫，但未公布地图坐标、遇见频率或保证捕获结果。',
            },
            { t: 'h', c: '怎么使用这张追踪表？' },
            { t: 'li', c: '先确认当前 UTC+8 时间位于对应活动窗口内' },
            { t: 'li', c: '前往指定区域前先达到 Student II' },
            { t: 'li', c: '即时地图标记或规则变动以游戏内活动公告为准' },
            { t: 'li', c: '社区坐标、刷取路线与概率说法在可复现前均视为未证实' },
            { t: 'h', c: '这和 Prismana、闪耀样式有什么不同？' },
            {
              t: 'p',
              c: '本页追踪的是限时活动中点名的 Prismana Form 伊莫。Prismana 形态与闪耀样式在 AniimoDex 数据中是不同系统；活动出现不代表闪耀结果、数值变化或保证捕获。',
            },
            { t: 'h', c: '活动结束后会怎样？' },
            {
              t: 'p',
              c: '即使本静态页尚未更新，超过表列截止时间也应视为该窗口已结束。时间表是官方公告的日期记录，不是实时监控，也不代表主打伊莫永久可获得；后续活动需新的已核验官方公告。',
            },
            {
              t: 'quote',
              c: '活动来源最后核验：2026 年 10 月 11 日。时间均为 UTC+8，依据 9 月 23 日 1.1 公告；此为时间表快照，不是实测实时开放状态，请以截止时间和游戏内公告为准。',
            },
          ],
        };
  }
  if (guide === english['aniimo-mobile']) {
    return traditional
      ? {
          title: 'Aniimo 手機版已上線：iOS 與 Android 下載狀態',
          subtitle:
            '1.1 版本已於 9 月 23 日推動 Aniimo 行動端全球上線；商店、帳號與裝置可用性仍可能不同。',
          tag: '手機版',
          lead: 'Aniimo 已在 9 月 23 日 1.1 版本更新後官方宣布行動端全球上線。請使用當地官方 App Store 或 Google Play 條目；全球上線不代表每個地區、帳號和裝置會顯示相同按鈕。',
          body: [
            { t: 'h', c: 'Aniimo 手機版現在可以玩嗎？' },
            {
              t: 'p',
              c: '可以。官方 1.1 版本公告表示，Aniimo 在 9 月 23 日維護後正式於行動端全球上線。中國區 App Store 與美國區 Google Play 條目也已分別實際核驗。',
            },
            { t: 'h', c: '手機版狀態一覽' },
            {
              t: 'table',
              head: ['項目', '已核驗狀態'],
              rows: [
                ['行動端全球上線', '官方宣布 9 月 23 日 1.1 維護後上線'],
                ['iPhone / iPad', '中國區 App Store 已核驗；請查看當地商店'],
                ['Android', '美國區 Google Play 已核驗安裝按鈕；請查看當地帳號與裝置'],
                ['遊戲內郵件', '補償將透過遊戲內郵件發送；請以遊戲內目前狀態為準'],
                ['跨端存檔與進度', '已登記官方來源仍無完整政策'],
              ],
            },
            { t: 'h', c: '為什麼仍可能看不到下載按鈕？' },
            {
              t: 'p',
              c: '商店推送、國家、帳號地區、年齡設定與裝置相容性仍可能影響顯示。請使用實際遊玩帳號和裝置開啟官方條目，不要安裝第三方 APK 或修改版客戶端。',
            },
            { t: 'h', c: 'iOS 已核驗的要求是什麼？' },
            {
              t: 'p',
              c: '中國區 App Store 列出 iOS 15.0 或更高版本、3.7 GB 商店大小，並支援 iPhone 與 iPad。這些商店資料不能保證每台裝置都有相同效能。',
            },
            { t: 'h', c: '手機版與 PC / 主機進度互通嗎？' },
            {
              t: 'p',
              c: '已登記的官方來源仍未公開完整的跨存檔、跨進度、購買與付費貨幣轉移政策。在官方公開帳號政策前，社群說法仍視為未證實。',
            },
            {
              t: 'quote',
              c: '官方來源最後核驗：2026 年 9 月 26 日。行動端已官方上線，但仍需在當地商店確認裝置可用性。',
            },
          ],
        }
      : {
          title: 'Aniimo 手游已上线：iOS 与 Android 下载状态',
          subtitle:
            '1.1 版本已于 9 月 23 日推动 Aniimo 移动端全球上线；商店、账号与设备可用性仍可能不同。',
          tag: '手游',
          lead: 'Aniimo 已在 9 月 23 日 1.1 版本更新后官方宣布移动端全球上线。请使用当地官方 App Store 或 Google Play 条目；全球上线不代表每个地区、账号和设备会显示相同按钮。',
          body: [
            { t: 'h', c: 'Aniimo 手游现在可以玩吗？' },
            {
              t: 'p',
              c: '可以。官方 1.1 版本公告表示，Aniimo 在 9 月 23 日维护后正式于移动端全球上线。中国区 App Store 与美国区 Google Play 条目也已分别实际核验。',
            },
            { t: 'h', c: '移动端状态一览' },
            {
              t: 'table',
              head: ['项目', '已核验状态'],
              rows: [
                ['移动端全球上线', '官方宣布 9 月 23 日 1.1 维护后上线'],
                ['iPhone / iPad', '中国区 App Store 已核验；请查看当地商店'],
                ['Android', '美国区 Google Play 已核验安装按钮；请查看当地账号与设备'],
                ['游戏内邮件', '补偿将通过游戏内邮件发送；请以游戏内当前状态为准'],
                ['跨端存档与进度', '已登记官方来源仍无完整政策'],
              ],
            },
            { t: 'h', c: '为什么仍可能看不到下载按钮？' },
            {
              t: 'p',
              c: '商店推送、国家、账号地区、年龄设置与设备兼容性仍可能影响显示。请使用实际游玩账号和设备打开官方条目，不要安装第三方 APK 或修改版客户端。',
            },
            { t: 'h', c: 'iOS 已核验的要求是什么？' },
            {
              t: 'p',
              c: '中国区 App Store 列出 iOS 15.0 或更高版本、3.7 GB 商店大小，并支持 iPhone 与 iPad。这些商店资料不能保证每台设备都有相同性能。',
            },
            { t: 'h', c: '手游与 PC / 主机进度互通吗？' },
            {
              t: 'p',
              c: '已登记的官方来源仍未公布完整的跨存档、跨进度、购买与付费货币转移政策。在官方公布账号政策前，社区说法仍视为未证实。',
            },
            {
              t: 'quote',
              c: '官方来源最后核验：2026 年 9 月 26 日。移动端已官方上线，但仍需在当地商店确认设备可用性。',
            },
          ],
        };
  }
  const map: Record<string, [string, string, string]> = {
    'aniimo-crossplay-cross-save': [
      traditional
        ? 'Aniimo 支援跨平台連線嗎？平台組合、跨平台存檔與進度互通'
        : 'Aniimo 支持跨平台联机吗？平台组合、跨平台存档与进度互通',
      traditional
        ? '官方列出跨平台多人；查看 PC、PS5、Xbox 與手機版目前可用狀態，以及具體組合、跨平台存檔、進度與付費轉移仍未公開的範圍。'
        : '官方列出跨平台多人；查看 PC、PS5、Xbox 与手游当前可用状态，以及具体组合、跨平台存档、进度与付费转移仍未公开的范围。',
      traditional ? '跨平台' : '跨平台',
    ],
    'aniimo-pre-registration': [
      traditional ? 'Aniimo 上線後預約獎勵與資格查詢' : 'Aniimo 上线后预约奖励与资格查询',
      traditional
        ? 'Aniimo 已上線；查看官方首發獎勵、帳號資格與領取狀態，避免將已過期的預約資訊當作目前下載或保證獎勵。'
        : 'Aniimo 已上线；查看官方首发奖励、账号资格与领取状态，避免将已过期的预约信息当作当前下载或保证奖励。',
      traditional ? '首發獎勵' : '首发奖励',
    ],
    'aniimo-face-data-import': [
      traditional
        ? 'Aniimo 捏臉資料匯入：目前核驗狀態與安全檢查'
        : 'Aniimo 捏脸数据导入：当前核验状态与安全检查',
      traditional
        ? '官方步驟尚未公開時，先確認可核驗資訊並避免不安全的第三方檔案。'
        : '官方步骤尚未公开时，先确认可核验信息并避免不安全的第三方文件。',
      traditional ? '角色建立' : '角色创建',
    ],
    'aniimo-launch-checklist-known-issues': [
      traditional
        ? 'Aniimo 伊莫已知問題：登入、閃退、進度與連線'
        : 'Aniimo 伊莫已知问题：登录、闪退、进度与联机',
      traditional
        ? '區分已核驗平台資訊、安全排查步驟與尚未證實的問題報告。'
        : '区分已核验平台信息、安全排查步骤与尚未证实的问题报告。',
      traditional ? '已知問題' : '已知问题',
    ],
    'aniimo-choose-by-mobility-role': [
      traditional ? '如何按移動能力和戰鬥定位選擇伊莫' : '如何按移动能力和战斗定位选择伊莫',
      traditional
        ? '使用官方移動能力與定位欄位篩選探索和隊伍功能。'
        : '使用官方移动能力与定位字段筛选探索和队伍功能。',
      traditional ? '選擇指南' : '选择指南',
    ],
    'aniimo-launch-watchlist': [
      traditional ? 'Aniimo 首發值得關注的 12 隻伊莫' : 'Aniimo 首发值得关注的 12 只伊莫',
      traditional ? '根據官方功能資料建立的透明清單。' : '根据官方功能资料建立的透明清单。',
      traditional ? '關注清單' : '关注清单',
    ],
  };
  const [title, subtitle, tag] = map[Object.keys(english).find((key) => english[key] === guide)!];
  return { ...guide, title, subtitle, tag };
}

function octoberFeedbackBlocks(locale: string, slug: string): LaunchGuideBlock[] {
  const en = locale === 'en';
  const traditional = locale === 'zh-Hant';
  const text = (englishText: string, simplified: string, traditionalText: string) =>
    en ? englishText : traditional ? traditionalText : simplified;
  const damage: LaunchGuideBlock[] = [
    {
      t: 'h',
      c: text(
        'Why does more ATK sometimes give the same damage?',
        '为什么增加攻击，伤害却可能不变？',
        '為什麼增加攻擊，傷害卻可能不變？'
      ),
    },
    {
      t: 'p',
      c: text(
        'The October 13 developer explanation describes a damage-calculation safeguard for non-DPS Aniimo: at low ATK, an ATK boost is calculated from level, or from BREAK for BREAK Aniimo. Below the guaranteed minimum, raising displayed ATK may not immediately raise damage. This is not a rule for every Aniimo, nor proof that ATK is useless.',
        '10 月 13 日官方解释：非输出定位伊莫在低攻击时，伤害计算会按等级补足攻击；BREAK 定位则涉及 BREAK 属性。低于保底值时，提高面板攻击可能不会立刻提高伤害。这不适用于所有伊莫，也不代表攻击属性无用。',
        '10 月 13 日官方解釋：非輸出定位伊莫在低攻擊時，傷害計算會按等級補足攻擊；BREAK 定位則涉及 BREAK 屬性。低於保底值時，提高面板攻擊可能不會立刻提高傷害。這不適用於所有伊莫，也不代表攻擊屬性無用。'
      ),
    },
    {
      t: 'p',
      c: text(
        'The post announces a version 1.1 refinement intended to make ATK increases affect damage more directly. It is a plan in this source, not a verified deployed fix. No full formula or thresholds are published here; this explanation cannot establish an optimal build, exact allocation or calculator.',
        '该公告计划在 1.1 调整计算，使攻击提升更直接影响伤害；本来源中的表述是计划，不是已核验上线的修复。未公布完整公式与阈值，不能据此计算最优配装或精确加点。',
        '該公告計畫在 1.1 調整計算，使攻擊提升更直接影響傷害；本來源中的表述是計畫，不是已核驗上線的修正。未公布完整公式與閾值，不能據此計算最優配裝或精確加點。'
      ),
    },
  ];
  const investigation: LaunchGuideBlock[] = [
    {
      t: 'h',
      c: text(
        'October 13: investigated reports are not completed fixes',
        '10 月 13 日：调查中的反馈不是已完成修复',
        '10 月 13 日：調查中的回饋不是已完成修正'
      ),
    },
    {
      t: 'p',
      c: text(
        'The developer says Aniimo and Chest spawn probabilities have not received numerical changes, while spawn, combat disengagement and aggro reports are being investigated. This is the developer statement, not an independent test or confirmation that every reported symptom is a bug. Rescue improvements and Chaos Mode changes are planned, with no delivery date in this notice.',
        '官方表示未调整伊莫或宝箱刷新概率数值，同时正在调查刷新、脱战和仇恨反馈。这是开发者声明，不是本站实测，也不代表每种现象都已确认为 Bug。救援体验与混沌模式改进仍属计划，本公告未给出实装日期。',
        '官方表示未調整伊莫或寶箱刷新機率數值，同時正在調查刷新、脫戰和仇恨回饋。這是開發者聲明，不是本站實測，也不代表每種現象都已確認為 Bug。救援體驗與混沌模式改進仍屬計畫，本公告未給出實裝日期。'
      ),
    },
  ];
  const egg: LaunchGuideBlock[] = [
    ...investigation,
    {
      t: 'h',
      c: text(
        'Why do more Aniimo appear during a Sanctum run?',
        '为什么圣所探索途中会出现更多伊莫？',
        '為什麼聖所探索途中會出現更多伊莫？'
      ),
    },
    {
      t: 'p',
      c: text(
        'Not all Aniimo spawn at the start. More can appear as exploration progresses; digging up rare Aniimo Eggs or Rare Treasure disturbs dormant Aniimo and attracts them. Do not assume the opening enemy count is the total encounter count, or convert this explanation into an exact spawn timer.',
        '官方解释，并非所有伊莫都在开局出现，探索过程中可能继续出现；挖掘稀有伊莫蛋或稀有宝藏会惊动并吸引休眠伊莫。不要把开局数量当成整局数量，也不能由此推算精确刷新计时。',
        '官方解釋，並非所有伊莫都在開局出現，探索過程中可能繼續出現；挖掘稀有伊莫蛋或稀有寶藏會驚動並吸引休眠伊莫。不要把開局數量當成整局數量，也不能由此推算精確刷新計時。'
      ),
    },
    {
      t: 'h',
      c: text(
        'Are S1 Collectibles permanently missable?',
        'S1 收藏品错过后会绝版吗？',
        'S1 收藏品錯過後會絕版嗎？'
      ),
    },
    {
      t: 'p',
      c: text(
        'The developer plans more reliable acquisition through new gameplay in the second half of S1, and previous-season Collectibles returning in future events. No exact return date or complete item list is given; do not promise that a particular reward is available now.',
        '官方计划在 S1 后半段通过新玩法提供更稳定的获取方式，往季收藏品会在未来活动回归；未给出具体回归日期或完整物品清单，不能承诺某项奖励现在可领。',
        '官方計畫在 S1 後半段透過新玩法提供更穩定的取得方式，往季收藏品會在未來活動回歸；未給出具體回歸日期或完整物品清單，不能承諾某項獎勵現在可領。'
      ),
    },
    {
      t: 'h',
      c: text(
        'Chaos Mode: what is planned, not live-confirmed?',
        '混沌模式：哪些是计划而非已实装？',
        '混沌模式：哪些是計畫而非已實裝？'
      ),
    },
    {
      t: 'p',
      c: text(
        'Plans include more suitable Aniimo, more Chip sources including Heal and melee-support Chips, and Sanctum interactions granting temporary abilities. Future high-difficulty content is intended to resemble optional Limited-Time Challenges with reasonable rewards. No best team or new drop rate is established by these plans.',
        '计划包括更多适配伊莫、治疗及近战相关 Chip 的获取渠道，以及提供临时能力的圣所互动。后续高难内容倾向于可选的限时挑战与合理奖励；这些计划不能证明某个队伍最强或新的掉落率。',
        '計畫包括更多適配伊莫、治療及近戰相關 Chip 的取得渠道，以及提供臨時能力的聖所互動。後續高難內容傾向於可選的限時挑戰與合理獎勵；這些計畫不能證明某個隊伍最強或新的掉落率。'
      ),
    },
  ];
  let blocks: LaunchGuideBlock[] = [];
  if (slug === 'aniimo-egg-heist') blocks = egg;
  if (slug === 'aniimo-choose-by-mobility-role') blocks = damage;
  if (slug === 'aniimo-launch-checklist-known-issues') blocks = investigation;
  if (slug === 'aniimo-dev-dispatch-roadmap')
    blocks = [
      ...investigation,
      ...damage,
      {
        t: 'h',
        c: text(
          'Egg Heist update cadence and collection plans',
          'Egg Heist 更新节奏与收藏计划',
          'Egg Heist 更新節奏與收藏計畫'
        ),
      },
      {
        t: 'p',
        c: text(
          'The October 13 plan describes major seasonal updates and smaller updates every two weeks: PvE focus in the first half, casual competition in the second half, and new Collectibles, maps, Aniimo and gameplay every half-season. Past Collectibles are intended to return through future events. This is intended cadence, not guaranteed dates or confirmation that content is already live.',
          '10 月 13 日计划为每赛季大更新、每两周小更新：前半季侧重 PvE，后半季侧重休闲竞技，每半季增加收藏品、地图、伊莫和玩法。往季收藏品计划通过未来活动回归。这是预期节奏，不是保证日期或已上线清单。',
          '10 月 13 日計畫為每賽季大更新、每兩週小更新：前半季側重 PvE，後半季側重休閒競技，每半季增加收藏品、地圖、伊莫和玩法。往季收藏品計畫透過未來活動回歸。這是預期節奏，不是保證日期或已上線清單。'
        ),
      },
    ];
  return blocks.length
    ? [
        ...blocks,
        {
          t: 'quote',
          c: text(
            'Source: official Dev Feedback | Oct 13, checked October 13, 2026. This is developer guidance and plans, not independent gameplay testing or a new patch report.',
            '来源：官方 Dev Feedback | Oct 13，2026 年 10 月 13 日核验。这是开发者解释与计划，不是本站实测或新补丁实装报告。',
            '來源：官方 Dev Feedback | Oct 13，2026 年 10 月 13 日核驗。這是開發者解釋與計畫，不是本站實測或新補丁實裝報告。'
          ),
        },
      ]
    : [];
}

function october15PatchBlocks(locale: string, slug: string): LaunchGuideBlock[] {
  const text = (en: string, hans: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  const entries: Partial<Record<string, LaunchGuideBlock[]>> = {
    'aniimo-launch-checklist-known-issues': [
      {
        t: 'h',
        c: text(
          'October 15 patch 1.0.3732728.0: confirmed fixes',
          '10 月 15 日 1.0.3732728.0：官方确认修复',
          '10 月 15 日 1.0.3732728.0：官方確認修正'
        ),
      },
      {
        t: 'table',
        head: [
          text('Issue', '问题', '問題'),
          text('Official patch status', '官方补丁状态', '官方補丁狀態'),
        ],
        rows: [
          [
            text(
              'Egg Heist key consumed but door would not open',
              'Egg Heist 消耗钥匙后门仍无法打开',
              'Egg Heist 消耗鑰匙後門仍無法打開'
            ),
            text('Listed as fixed', '列为已修复', '列為已修正'),
          ],
          [
            text(
              'Console Holo-Battle or NPC duel crashes',
              '主机端 Holo-Battle 或 NPC 对战崩溃',
              '主機端 Holo-Battle 或 NPC 對戰崩潰'
            ),
            text('Crash probability reduced', '崩溃概率已降低', '崩潰機率已降低'),
          ],
          [
            text(
              'Slow Holo-Battle and Egg Heist loading',
              'Holo-Battle 与 Egg Heist 加载缓慢',
              'Holo-Battle 與 Egg Heist 載入緩慢'
            ),
            text('Loading performance optimized', '加载性能已优化', '載入效能已改善'),
          ],
          [
            text(
              'Controller focus could apply Sparkling Sigil to the wrong target',
              '手柄焦点异常可能把 Sparkling Sigil 用错目标',
              '手柄焦點異常可能把 Sparkling Sigil 用錯目標'
            ),
            text(
              'Listed as fixed; still verify the selected target before use',
              '列为已修复；使用前仍应确认目标',
              '列為已修正；使用前仍應確認目標'
            ),
          ],
        ],
      },
      {
        t: 'p',
        c: text(
          'This was a no-downtime resource update. The official notice asks players to restart the client. A patch note confirms the listed change, but it does not guarantee that every similar symptom on every device has disappeared.',
          '这是一次不停服资源更新，官方要求重启客户端。补丁记录确认的是所列修复，不代表所有设备上的类似症状都必然消失。',
          '這是一次不停服資源更新，官方要求重新啟動客戶端。補丁記錄確認的是所列修正，不代表所有裝置上的類似症狀都必然消失。'
        ),
      },
      {
        t: 'p',
        c: text(
          'The notice also announces 100 Glimmers for players who registered before the version 1.1 update. Eligibility and delivery come from the official notice; AniimoDex has not tested individual mail delivery.',
          '公告另列出 100 Glimmer 补偿，资格为 1.1 版本更新前完成注册的玩家。资格与发放说明来自官方公告，AniimoDex 未实测个别账号的邮件到账情况。',
          '公告另列出 100 Glimmer 補償，資格為 1.1 版本更新前完成註冊的玩家。資格與發放說明來自官方公告，AniimoDex 未實測個別帳號的郵件到帳情況。'
        ),
      },
    ],
    'aniimo-egg-heist': [
      {
        t: 'h',
        c: text(
          'Door key issue fixed in 1.0.3732728.0',
          '1.0.3732728.0 已修复钥匙开门问题',
          '1.0.3732728.0 已修正鑰匙開門問題'
        ),
      },
      {
        t: 'p',
        c: text(
          'The October 15 patch lists the case where a key was consumed but the door still would not open as fixed. It separately optimizes Egg Heist loading. These entries do not confirm that every Erlath, spawn, aggro, matchmaking or route report is resolved; update and restart first, then report the exact version and symptom if it persists.',
          '10 月 15 日补丁将“钥匙已消耗但门仍打不开”列为已修复，并单独优化 Egg Heist 加载。它没有确认 Erlath、刷新、仇恨、匹配或路线相关的所有报告都已解决；请先更新并重启，持续出现时记录版本和具体症状再反馈。',
          '10 月 15 日補丁將「鑰匙已消耗但門仍打不開」列為已修正，並另外改善 Egg Heist 載入。它沒有確認 Erlath、刷新、仇恨、配對或路線相關的所有回報都已解決；請先更新並重新啟動，持續發生時記錄版本與具體症狀再回報。'
        ),
      },
    ],
    'aniimo-rv-homeland-guide': [
      {
        t: 'h',
        c: text(
          'Home Season bonus and Harvest Gathering stage 3',
          'Home Season 限时增益与 Harvest Gathering 第三阶段',
          'Home Season 限時增益與 Harvest Gathering 第三階段'
        ),
      },
      {
        t: 'p',
        c: text(
          'Patch 1.0.3732728.0 starts a limited Home Season bonus: Moondew Radish and Waxing Moon Pepper have increased mutation rates, and products from those crops grant more Harvest Moon Points. The announcement does not publish the exact multiplier or mutation percentage.',
          '1.0.3732728.0 开启 Home Season 限时增益：Moondew Radish 与 Waxing Moon Pepper 的变异率提高，这两种作物产品获得的 Harvest Moon Points 也会增加。公告未公开具体倍率或变异概率。',
          '1.0.3732728.0 開啟 Home Season 限時增益：Moondew Radish 與 Waxing Moon Pepper 的變異率提高，這兩種作物產品獲得的 Harvest Moon Points 也會增加。公告未公開具體倍率或變異機率。'
        ),
      },
      {
        t: 'table',
        head: [
          text('Region', '地区', '地區'),
          text(
            'Harvest Gathering stage 3',
            'Harvest Gathering 第三阶段',
            'Harvest Gathering 第三階段'
          ),
        ],
        rows: [
          [text('Europe', '欧洲', '歐洲'), 'October 20, 20:00 UTC'],
          [text('Americas', '美洲', '美洲'), 'October 20, 16:00 UTC-4'],
          [text('Asia-Pacific', '亚太', '亞太'), 'October 21, 04:00 UTC+8'],
        ],
      },
      {
        t: 'p',
        c: text(
          'The same patch fixes Furniture Store purchase quantities unexpectedly reverting to one and adds Select All to controller batch acceleration in Home. These are official patch entries, not an independently tested guarantee for every layout or controller.',
          '同一补丁修复家具商店购买数量突然变为 1 的问题，并为 Home 手柄批量加速增加 Select All。这些是官方补丁记录，不是本站对所有布局或手柄的实测保证。',
          '同一補丁修正家具商店購買數量突然變為 1 的問題，並為 Home 手柄批次加速增加 Select All。這些是官方補丁記錄，不是本站對所有佈局或手柄的實測保證。'
        ),
      },
    ],
    'aniimo-language-controller-support': [
      {
        t: 'h',
        c: text(
          'Console and controller fixes in 1.0.3732728.0',
          '1.0.3732728.0 主机与手柄修复',
          '1.0.3732728.0 主機與手柄修正'
        ),
      },
      {
        t: 'table',
        head: [text('Area', '项目', '項目'), text('Official change', '官方改动', '官方改動')],
        rows: [
          [
            text('Console stability', '主机稳定性', '主機穩定性'),
            text(
              'Reduced crash probability in Holo-Battle and NPC duels',
              '降低 Holo-Battle 与 NPC 对战崩溃概率',
              '降低 Holo-Battle 與 NPC 對戰崩潰機率'
            ),
          ],
          [
            text('Loading', '加载', '載入'),
            text(
              'Optimized Holo-Battle and Egg Heist loading',
              '优化 Holo-Battle 与 Egg Heist 加载',
              '改善 Holo-Battle 與 Egg Heist 載入'
            ),
          ],
          [
            text('Console chat', '主机聊天', '主機聊天'),
            text('Fixed incorrect message order', '修复消息顺序错误', '修正訊息順序錯誤'),
          ],
          [
            text('Home controller input', 'Home 手柄操作', 'Home 手柄操作'),
            text(
              'Added Select All for batch acceleration and fixed an input conflict',
              '批量加速增加 Select All，并修复按键冲突',
              '批次加速增加 Select All，並修正按鍵衝突'
            ),
          ],
          [
            text('Controller focus', '手柄焦点', '手柄焦點'),
            text(
              'Fixed focus errors that could use Sparkling Sigil on the wrong target',
              '修复可能导致 Sparkling Sigil 用错目标的焦点错误',
              '修正可能導致 Sparkling Sigil 用錯目標的焦點錯誤'
            ),
          ],
        ],
      },
      {
        t: 'p',
        c: text(
          'Install the official update and restart before retesting. “Reduced crash probability” is not a promise of zero crashes, and the note does not establish complete compatibility for every controller or handheld PC.',
          '请安装官方更新并重启后再测试。“降低崩溃概率”不等于零崩溃，公告也没有证明所有手柄或掌机均完全兼容。',
          '請安裝官方更新並重新啟動後再測試。「降低崩潰機率」不等於零崩潰，公告也沒有證明所有手柄或掌機均完全相容。'
        ),
      },
    ],
  };
  const blocks = entries[slug];
  return blocks
    ? [
        ...blocks,
        {
          t: 'quote',
          c: text(
            'Source: official patch 1.0.3732728.0, published October 15 and checked October 16, 2026.',
            '来源：官方 1.0.3732728.0 补丁，2026 年 10 月 15 日发布、10 月 16 日核验。',
            '來源：官方 1.0.3732728.0 補丁，2026 年 10 月 15 日發布、10 月 16 日核驗。'
          ),
        },
      ]
    : [];
}

function getBaseLaunchGuide(locale: string, slug: string): LaunchGuide | undefined {
  const partTwoGuide = getPartTwoGuide(locale, slug);
  if (partTwoGuide) return slug === 'aniimo-launch-checklist-known-issues'
    ? { ...partTwoGuide, body: [...partTwoGuide.body, ...supportFaqBlocks(locale)] }
    : partTwoGuide;
  const accessGuide = getAccessGuide(locale, slug);
  if (accessGuide) return accessGuide;
  const guide = english[slug];
  if (!guide) return undefined;
  const localizedGuide = localized(locale, guide);
  const patch = october15PatchBlocks(locale, slug);
  const feedback = octoberFeedbackBlocks(locale, slug);
  const accountUpdate = ['aniimo-crossplay-cross-save', 'aniimo-progress-account-safety', 'aniimo-dev-dispatch-roadmap'].includes(slug) ? novemberAccountBlocks(locale, slug) : [];
  const result = { ...localizedGuide, body: [...accountUpdate, ...patch, ...feedback, ...localizedGuide.body] };
  if (slug === 'aniimo-language-controller-support') {
    result.body.push(...controllerOptimizationGuide(locale).body.slice(-2));
  }
  if (locale === 'en') return result;
  const traditional = locale === 'zh-Hant';
  const additions: Partial<Record<string, LaunchGuideBlock[]>> = {
    'aniimo-crossplay-cross-save': [
      {
        t: 'h',
        c: traditional
          ? 'Steam、PSN 或 Xbox 綁錯 UID 怎麼辦？'
          : 'Steam、PSN 或 Xbox 绑错 UID 怎么办？',
      },
      {
        t: 'p',
        c: traditional
          ? '官方流程為 Customer Support > Quick Support Links > Account Issues > Steam Relink (PSN/Xbox)。工單需提供平台 ID、目前 UID 與綁定信箱、要解除的 UID，以及該 UID 綁定的平台。此流程不代表已確認跨平台存檔。'
          : '官方流程为 Customer Support > Quick Support Links > Account Issues > Steam Relink (PSN/Xbox)。工单需提供平台 ID、当前 UID 与绑定邮箱、要解除的 UID，以及该 UID 绑定的平台。此流程不代表已确认跨平台存档。',
      },
    ],
    'aniimo-progress-account-safety': [
      ...accountFaqBlocks(locale),
      { t: 'h', c: traditional ? '哪一種官方恢復情況符合我？' : '哪一种官方恢复情况符合我？' },
      {
        t: 'table',
        head: [traditional ? '情況' : '情况', traditional ? '官方下一步' : '官方下一步'],
        rows: traditional
          ? [
              [
                '進度消失後建立了新角色',
                '填寫寄至註冊信箱的帳號選擇問卷；官方表示提交後目標在 72 小時內處理',
              ],
              ['沒有建立新角色', '官方表示原進度應已恢復；仍缺失時聯絡支援'],
              ['角色出現在其他地區', '先切回原本遊玩的伺服器地區'],
              ['沒有問卷、回覆或恢復結果', '向官方支援提供 UID、登入信箱、log 檔和伺服器地區'],
            ]
          : [
              [
                '进度消失后创建了新角色',
                '填写寄至注册邮箱的账号选择问卷；官方表示提交后目标在 72 小时内处理',
              ],
              ['没有创建新角色', '官方表示原进度应已恢复；仍缺失时联系支持'],
              ['角色出现在其他地区', '先切回原本游玩的服务器地区'],
              ['没有问卷、回复或恢复结果', '向官方支持提供 UID、登录邮箱、log 文件和服务器地区'],
            ],
      },
      {
        t: 'h',
        c: traditional
          ? '如何申請官方 Steam、PSN 或 Xbox 重綁？'
          : '如何申请官方 Steam、PSN 或 Xbox 重绑？',
      },
      {
        t: 'p',
        c: traditional
          ? '進入 Customer Support > Quick Support Links > Account Issues > Steam Relink (PSN/Xbox)，提供平台 ID、目前 UID 與綁定信箱、要解除的 UID，以及該 UID 綁定的平台。工單處理期間不要自行解除綁定或覆蓋角色。'
          : '进入 Customer Support > Quick Support Links > Account Issues > Steam Relink (PSN/Xbox)，提供平台 ID、当前 UID 与绑定邮箱、要解除的 UID，以及该 UID 绑定的平台。工单处理期间不要自行解除绑定或覆盖角色。',
      },
    ],
    'aniimo-mobile': [
      { t: 'h', c: traditional ? '官方如何回應手機卡頓與過熱？' : '官方如何回应手机卡顿与过热？' },
      {
        t: 'p',
        c: traditional
          ? '開發者答疑表示已有專門團隊處理手機卡頓與過熱，但未公布 ETA、支援裝置清單或效能測試結果，因此這是已確認的工作方向，不是已驗證完成的修正。'
          : '开发者答疑表示已有专门团队处理手机卡顿与过热，但未公布 ETA、支持设备清单或性能测试结果，因此这是已确认的工作方向，不是已验证完成的修复。',
      },
      { t: 'link', href: sourceById.get('aniimo-steam-dev-dispatch-1-2026-10-01')!.url, c: traditional ? '查看10月1日開發者答疑的手機效能說明' : '查看10月1日开发者答疑的手机性能说明' },
    ],
    'aniimo-launch-checklist-known-issues': [
      {
        t: 'h',
        c: traditional ? '9 月 30 日 1.0.3629693.0 補丁' : '9 月 30 日 1.0.3629693.0 补丁',
      },
      {
        t: 'p',
        c: traditional
          ? '官方補丁修正多項任務與進度阻塞、Egg Heist 缺少 Sanctum 入口、Stellarys 控制免疫、家園模型、控制器操作和主機問題；新增 Erlath、提高混沌 Stellarys Starine 掉落、降低 Harvest Moon Point 要求並改善登入與場景切換。符合條件的 1.1 前帳號可獲 100 Glimmers。'
          : '官方补丁修复多项任务与进度阻塞、Egg Heist 缺少 Sanctum 入口、Stellarys 控制免疫、家园模型、手柄操作和主机问题；新增 Erlath、提高混沌 Stellarys Starine 掉落、降低 Harvest Moon Point 要求并改善登录与场景切换。符合条件的 1.1 前账号可获 100 Glimmers。',
      },
    ],
    'aniimo-version-1-1-update': [
      {
        t: 'h',
        c: traditional
          ? '後續補丁與 10 月 11 日核對的活動窗口'
          : '后续补丁与 10 月 11 日核对的活动窗口',
      },
      {
        t: 'p',
        c: traditional
          ? '1.0.3629693.0 修正任務、Egg Heist、家園、控制器與主機問題。魅樂薇已於 10 月 5 日結束，伊莫大發現已於 10 月 9 日結束；摩托郎窗口至 10 月 12 日 03:59（UTC+8），之後接檔尚未核驗。旅途拾光為 10 月 1 日 04:00 至 10 月 29 日 03:59，Student I 可參與累計登入；彩虹鳶尾傳奇旅途至 12 月 10 日 07:59。這是公告時間表，不是即時開放實測。'
          : '1.0.3629693.0 修复任务、Egg Heist、家园、手柄与主机问题。魅乐薇已于 10 月 5 日结束，伊莫大发现已于 10 月 9 日结束；摩托郎窗口至 10 月 12 日 03:59（UTC+8），之后接档尚未核验。旅途拾光为 10 月 1 日 04:00 至 10 月 29 日 03:59，Student I 可参与累计登录；彩虹鸢尾传奇旅途至 12 月 10 日 07:59。这是公告时间表，不是实时开放实测。',
      },
    ],
  };
  const extra = additions[slug];
  if (!extra) return result;
  return {
    ...result,
    body: [
      ...result.body,
      ...extra,
      {
        t: 'quote',
        c:
          slug === 'aniimo-version-1-1-update'
            ? traditional
              ? '活動時間表於 2026 年 10 月 11 日重新核對；歷史補丁摘要保留原日期。'
              : '活动时间表于 2026 年 10 月 11 日重新核对；历史补丁摘要保留原日期。'
            : ['aniimo-launch-checklist-known-issues', 'aniimo-progress-account-safety'].includes(
                  slug
                )
              ? traditional
                ? '歷史補丁與重綁公告核驗記錄：2026 年 10 月 4 日；本次新增的首發 FAQ 於 10 月 11 日重新核對。'
                : '历史补丁与重绑公告核验记录：2026 年 10 月 4 日；本次新增的首发 FAQ 于 10 月 11 日重新核对。'
              : traditional
                ? '上述歷史公告核對於2026年10月4日；其他來源的核對日期見各段與來源清單。'
                : '上述历史公告核对于2026年10月4日；其他来源的核对日期见各段与来源清单。',
      },
    ],
  };
}

export function getPracticalSupportBlocks(locale: string, slug: string): LaunchGuideBlock[] {
  if (slug === 'aniimo-forms-explained') return [{ t: 'link', href: '/guide/aniimo-prismana-potential-breeding-guide', c: locale === 'en' ? 'Before using a Prismana Orb: compare unlock requirements and regional variants' : locale === 'zh-Hant' ? '使用 Prismana Orb 前：對照解鎖前置與區域版本' : '使用 Prismana Orb 前：对照解锁前置与区域版本' }];
  const text = (en: string, hans: string, hant: string) =>
    locale === 'en' ? en : locale === 'zh-Hant' ? hant : hans;
  if (slug === 'aniimo-system-requirements') return [
    { t: 'h', c: text('Which storage figure applies to my client?', '哪个存储要求对应我的客户端？', '哪個儲存需求對應我的用戶端？') },
    { t: 'table', head: [text('Listing / check date', '商店／核对日期', '商店／核對日期'), text('Listed free space', '列出的可用空间', '列出的可用空間'), text('How to use it', '如何使用', '如何使用')], rows: [
      ['Epic · 2026-09-16', '30 GB / SSD', text('Historical minimum/recommended tables below; SSD is specified for recommended.', '下方为历史最低／推荐配置；SSD 属推荐配置。', '下方為歷史最低／建議規格；SSD 屬建議規格。')],
      ['Steam · 2026-10-23', '40 GB', text('Observed Steam free-space requirement; recheck your current store before installing.', '当次 Steam 可用空间要求；安装前核对当前商店。', '當次 Steam 可用空間需求；安裝前核對目前商店。')],
    ] },
    { t: 'p', c: text('Different storefronts and observation dates do not establish one universal current size. Neither row measures the network download, patch workspace or final installed size. Keep extra update space according to the client prompt; no additional numeric allowance is verified here.', '商店与观察日期不同，不能据此得出统一的当前体积。两行都不是实测下载量、补丁临时空间或最终安装体积。按客户端提示预留更新空间；本页未确认额外空间的具体数字。', '商店與觀察日期不同，不能據此得出統一的目前體積。兩行都不是實測下載量、補丁暫存空間或最終安裝體積。按用戶端提示預留更新空間；本頁未確認額外空間的具體數字。') },
    { t: 'link', href: '/guide/how-to-download-aniimo', c: text('Choose the official client and diagnose an installation failure', '选择官方客户端并排查安装失败', '選擇官方用戶端並排查安裝失敗') },
  ];
  if (slug === 'is-aniimo-free-to-play') return currenciesGuide(locale).body;
  if (slug === 'getting-started') return [
    { t: 'h', c: text('Can I import a character appearance preset?', '可以导入角色外观预设吗？', '可以匯入角色外觀預設嗎？') },
    { t: 'p', c: text(
      'The sources used here do not establish a face-code format or cross-platform import workflow. Before replacing an appearance, keep a screenshot, check Import/Share/Preset options in the official client and confirm the region and version match. Do not run external preset executables or modified clients. A step-by-step import procedure is not verified here.',
      '本页来源尚未确认捏脸码格式或跨平台导入流程。替换外观前保留截图，在官方客户端检查 Import/Share/Preset 选项，并核对地区与版本是否一致。不要运行第三方预设程序或修改版客户端；本站尚未核验逐步导入流程。',
      '本頁來源尚未確認捏臉碼格式或跨平台匯入流程。替換外觀前保留截圖，在官方客戶端檢查 Import/Share/Preset 選項，並核對地區與版本是否一致。不要執行第三方預設程式或修改版客戶端；本站尚未核驗逐步匯入流程。'
    ) },
  ];
  const entries: Record<string, [string, string]> = {
    'aniimo-launch-checklist-known-issues': [
      text(
        'Wrong scene after teleporting: official recovery step',
        '传送后场景加载错误：官方处理步骤',
        '傳送後場景載入錯誤：官方處理步驟'
      ),
      text(
        'The September 29 and 30 patch notes describe a rare teleportation issue that loads the wrong scene. For that symptom, the official instruction is to go to the Outpost and use the green interaction point to reload the correct scene. This historical guidance is not a fix for every black screen, login error or network failure. If you cannot reach the Outpost, record your client version, server region, destination and screenshot for official support; do not delete saves or unlink your account.',
        '9 月 29 日与 30 日补丁记录了罕见的传送场景加载错误。针对此症状，官方指引是前往 Outpost（前哨站），使用绿色交互点重新加载正确场景。这是历史指引，不适用于所有黑屏、登录错误或网络故障。若无法到达前哨站，记录客户端版本、服务器地区、传送目标和截图并提交官方支持；不要删除存档或解除账号绑定。',
        '9 月 29 日與 30 日補丁記錄了罕見的傳送場景載入錯誤。針對此症狀，官方指引是前往 Outpost（前哨站），使用綠色互動點重新載入正確場景。這是歷史指引，不適用於所有黑屏、登入錯誤或網路故障。若無法到達前哨站，記錄客戶端版本、伺服器地區、傳送目標和截圖並提交官方支援；不要刪除存檔或解除帳號綁定。'
      ),
    ],
    'aniimo-catching-guide': [
      text(
        'Cannot catch the Alpha in the current state: what to check',
        'Cannot catch the Alpha in the current state：怎么排查',
        'Cannot catch the Alpha in the current state：怎麼排查'
      ),
      text(
        'Official patch 1.0.3616231.0 on September 29 marks an intermittent Alpha-catching failure with this exact message as fixed. That does not mean every capture restriction is a bug. First check for updates through your official platform. If the same message persists, send official support the client version, Alpha name, location, screenshot and reproduction steps. No force-catch method, guaranteed workaround or capture probability is established by this notice.',
        '9 月 29 日官方 1.0.3616231.0 补丁标记已修复偶发 Alpha 捕获失败及此错误提示，但不代表所有捕获限制都是 Bug。先通过所在平台的官方渠道检查更新；若相同提示持续出现，向官方支持提供客户端版本、Alpha 名称、地点、截图和复现步骤。本公告没有证明强制捕获方法、保证有效的临时办法或捕获概率。',
        '9 月 29 日官方 1.0.3616231.0 補丁標記已修正偶發 Alpha 捕獲失敗及此錯誤提示，但不代表所有捕獲限制都是 Bug。先透過所在平台的官方渠道檢查更新；若相同提示持續出現，向官方支援提供客戶端版本、Alpha 名稱、地點、截圖和重現步驟。本公告沒有證明強制捕獲方法、保證有效的臨時辦法或捕獲機率。'
      ),
    ],
    'aniimo-egg-heist': [
      text(
        'Encountered Erlath? The official target-priority advice',
        '遇到 Erlath：官方的目标优先级建议',
        '遇到 Erlath：官方的目標優先級建議'
      ),
      text(
        'September 30 patch 1.0.3629693.0 introduces Erlath as an enemy with group support abilities and explicitly advises prioritizing it when encountered. This supports a target-priority decision, not a guaranteed spawn location, best route or universal winning team. Check the current encounter before applying the advice.',
        '9 月 30 日 1.0.3629693.0 补丁新增具备群体支援能力的敌人 Erlath，并明确建议遇到时优先击败它。这能支持目标优先级判断，但不能证明固定刷新点、最佳路线或必胜阵容；请结合当前遭遇情况使用。',
        '9 月 30 日 1.0.3629693.0 補丁新增具備群體支援能力的敵人 Erlath，並明確建議遇到時優先擊敗它。這能支持目標優先級判斷，但不能證明固定刷新點、最佳路線或必勝陣容；請結合目前遭遇情況使用。'
      ),
    ],
    'aniimo-team-composition': [
      text(
        'Do not choose non-DPS Aniimo by displayed ATK alone',
        '非输出定位不要只按面板攻击选队员',
        '非輸出定位不要只按面板攻擊選隊員'
      ),
      text(
        'The October 13 developer explanation describes a low-ATK damage safeguard for non-DPS Aniimo, based on level or BREAK for BREAK Aniimo. Below the safeguard, adding displayed ATK may not immediately increase damage. Compare published roles, skills and BREAK information rather than ranking every role by ATK alone; the mobility-and-role guide explains the limits. The same post calls a damage refinement a version 1.1 plan. Despite earlier announcements also using 1.1, this specific change is not verified live here. No published threshold or full formula supports an exact allocation or best team.',
        '10 月 13 日开发者解释了非输出定位的低攻击伤害保底，按等级或 BREAK 定位的 BREAK 属性计算；低于保底时，增加面板攻击可能不会立刻提高伤害。请结合已公开定位、技能和 BREAK 信息判断功能，不要用攻击值给所有定位统一排名；移动能力与定位选择页解释了适用边界。同一公告把伤害调整称为 1.1 计划，虽然更早公告也使用 1.1 名称，本站尚未核验此项调整实装。未公布阈值或完整公式，不能推导精确加点或最强队伍。',
        '10 月 13 日開發者解釋了非輸出定位的低攻擊傷害保底，按等級或 BREAK 定位的 BREAK 屬性計算；低於保底時，增加面板攻擊可能不會立刻提高傷害。請結合已公開定位、技能和 BREAK 資訊判斷功能，不要用攻擊值給所有定位統一排名；移動能力與定位選擇頁解釋了適用邊界。同一公告把傷害調整稱為 1.1 計畫，雖然更早公告也使用 1.1 名稱，本站尚未核驗此項調整實裝。未公布閾值或完整公式，不能推導精確加點或最強隊伍。'
      ),
    ],
  };
  const entry = entries[slug];
  return entry
    ? [
        { t: 'h', c: entry[0] },
        { t: 'p', c: entry[1] },
        {
          t: 'quote',
          c: text(
            'Practical guidance added October 14, 2026 from the dated official sources listed below. Historical fixes and developer plans are not new patch releases or independently tested guarantees.',
            '实用说明于 2026 年 10 月 14 日补充，依据下方列明日期的官方来源。历史修复与开发计划不代表新补丁发布或本站实测保证。',
            '實用說明於 2026 年 10 月 14 日補充，依據下方列明日期的官方來源。歷史修正與開發計畫不代表新補丁發布或本站實測保證。'
          ),
        },
      ]
    : [];
}

export const launchGuideSlugs = Object.keys(english);

export function getLaunchGuide(locale: string, slug: string): LaunchGuide | undefined {
  if (slug === 'aniimo-co-dev-contest') return getCoDevGuide(locale);
  if (slug === 'aniimo-s2-featured-aniimo') return getS2FeaturedAniimoGuide(locale);
  if (slug === 'aniimo-s2-whisperwake-isles-guide') return getS2WhisperwakeGuide(locale);
  if (slug === 'aniimo-s2-ability-tree-chips-guide') return getS2AbilityTreeChipsGuide(locale);
  return applySeasonTransition(locale, slug, getBaseLaunchGuide(locale, slug));
}
