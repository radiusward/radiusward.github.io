// Copyright 2026 The radiusward Authors
// SPDX-License-Identifier: Apache-2.0
// The terms of the glossary: one list for the glossary page (src/content/docs/concepts/glossary.mdx) and for the links
// that the build puts on the first use of a term on a page (src/glossary-links.ts). Each explanation says what the
// documentation itself says, in one or two sentences; `see` is the page that has the whole story.

export type Term = {
	/** the anchor on the glossary page */
	id: string;
	term: string;
	group: 'network' | 'logins' | 'records' | 'cluster';
	/** one sentence: also the text shown when the pointer rests on a linked term */
	short: string;
	/** what else is worth knowing, on the glossary page only */
	more?: string;
	/** the page that explains it in full */
	see?: string;
	/** how the term is written in running text (a regular expression); without it the term is not linked */
	match?: string;
	/** `i` when upper and lower case both count */
	flags?: string;
	/** pages (by path) where the word means something else and is left alone */
	except?: string;
};

export const GLOSSARY_PATH = '/docs/concepts/glossary/';

export const TERMS: Term[] = [
	// the network side
	{
		id: 'nas', term: 'NAS', group: 'network',
		short: 'Network access server: the device that asks the RADIUS server, such as an access point, a switch, a broadband gateway or a VPN concentrator.',
		more: 'The name comes from RADIUS itself. A NAS sends logins for its users and reports their sessions.',
		see: '/docs/start/overview/', match: 'NAS(?:es)?',
	},
	{
		id: 'radius', term: 'RADIUS', group: 'network',
		short: 'The protocol by which network equipment asks whether a user or device may connect (authentication) and reports the sessions it carries (accounting).',
		see: '/docs/start/overview/',
	},
	{
		id: 'aaa', term: 'AAA', group: 'network',
		short: 'Authentication, authorization and accounting: who you are, what you may do, and a record of what you did.',
		match: 'AAA',
	},
	{
		id: '8021x', term: '802.1X', group: 'network',
		short: 'The standard by which a device logs in to a Wi-Fi network or a switch port before it gets access.',
		more: 'The access point or switch passes the login on to the RADIUS server and acts on its answer.',
		see: '/solutions/network-access/', match: '802\\.1X',
	},
	{
		id: 'radsec', term: 'RadSec', group: 'network',
		short: 'RADIUS carried over TLS instead of plain UDP, for a network between device and server that is not trusted.',
		see: '/docs/guides/radsec/', match: 'RadSec',
	},
	{
		id: 'dtls', term: 'DTLS', group: 'network',
		short: 'TLS for UDP. Like RadSec, it protects RADIUS on a network that is not trusted.',
		match: 'DTLS',
	},
	{
		id: 'coa', term: 'CoA (Change-of-Authorization)', group: 'network',
		short: 'A request from the server to the NAS that changes a session while it runs, for example its speed; a Disconnect request ends it.',
		match: 'CoA|Change-of-Authorization',
	},
	{
		id: 'realm', term: 'Realm', group: 'network',
		short: 'The part of a user name that says where the user belongs, such as example.org in alice@example.org.',
		more: 'radiusward can forward the logins and the accounting of a realm to other RADIUS servers.',
		match: 'realms?', flags: 'i',
	},
	{
		id: 'home-server', term: 'Home server', group: 'network',
		short: 'Another RADIUS server, to which the requests of a realm are forwarded.',
		match: 'home servers?', flags: 'i',
	},
	{
		id: 'tacacs', term: 'TACACS+', group: 'network',
		short: 'A protocol of its own for the administration of network devices: who may log in to a switch or router, which commands they may run, and a record of what they did.',
		see: '/docs/device-administration/tacacs/',
	},

	// logins
	{
		id: 'eap', term: 'EAP', group: 'logins',
		short: 'The framework for logins on Wi-Fi and wired 802.1X; its methods differ in what the device proves itself with.',
		more: 'A certificate (EAP-TLS), a password inside a protected tunnel (PEAP, TTLS, TEAP), a password alone (EAP-pwd) or a SIM card (EAP-SIM, EAP-AKA).',
		see: '/docs/authentication/choosing-a-method/', match: 'EAP(?![-‑\\w])',
	},
	{
		id: 'supplicant', term: 'Supplicant', group: 'logins',
		short: 'The software on a laptop, a phone or another device that logs it in to the network with EAP.',
		match: 'supplicants?', flags: 'i',
	},
	{
		id: 'pap-chap', term: 'PAP, CHAP and MS-CHAP', group: 'logins',
		short: 'Password logins without EAP, as VPN gateways, broadband gateways and captive portals send them.',
		see: '/docs/authentication/choosing-a-method/',
	},
	{
		id: 'totp', term: 'TOTP', group: 'logins',
		short: 'A one-time code from an authenticator app, asked for as a second factor after the password.',
		match: 'TOTP',
	},
	{
		id: 'identity-store', term: 'Identity store', group: 'logins',
		short: 'Where users and their credentials come from: a users file, SQL, LDAP, Active Directory, or code of your own.',
		see: '/docs/develop/plugins/', match: 'identity stores?', flags: 'i',
	},
	{
		id: 'netlogon', term: 'Netlogon', group: 'logins',
		short: 'The Windows protocol by which a domain controller checks a password for another server.',
		more: 'radiusward uses it for MS-CHAP and PAP logins against Active Directory, so PEAP with MS-CHAPv2 works.',
		see: '/docs/guides/active-directory/', match: 'Netlogon',
	},
	{
		id: 'check-items', term: 'Check items', group: 'logins',
		short: 'Conditions kept with a user that a login must meet besides the password.',
		match: 'check items?', flags: 'i',
	},
	{
		id: 'reply-attributes', term: 'Reply attributes', group: 'logins',
		short: 'What the answer to a login carries back to the NAS, such as a VLAN or a session time.',
		match: 'reply (?:attributes?|items?)', flags: 'i',
	},
	{
		id: 'simultaneous-use', term: 'Simultaneous-Use', group: 'logins',
		short: 'A limit on how many devices a user may have online at once, counted across all RADIUS servers.',
		match: 'Simultaneous-Use',
	},
	{
		id: 'virtual-server', term: 'Virtual server', group: 'logins',
		short: 'One of several networks served from the same cluster, each with ports, NAS clients, secrets, users and certificates of its own.',
		see: '/docs/operate/virtual-servers/', match: 'virtual servers?', flags: 'i',
	},

	// records
	{
		id: 'accounting', term: 'Accounting (session records)', group: 'records',
		short: 'The records a NAS sends about each session: a Start, Interim updates while it runs, and a Stop at the end.',
		more: 'Billing, usage limits and audits are built on them. This site also calls them session records.',
		see: '/docs/reliability/accounting-contract/',
	},
	{
		id: 'interim', term: 'Interim update', group: 'records',
		short: 'The record a NAS sends while a session runs, with its time and traffic so far.',
		match: 'Interim(?:[- ][Uu]pdates?)?s?',
	},
	{
		id: 'acknowledgement', term: 'Acknowledgement', group: 'records',
		short: 'The answer to an accounting record (an Accounting-Response). radiusward sends it only after the record is committed.',
		more: 'Until it arrives, the NAS keeps the record and sends it again. Other pages of this site call it a confirmation.',
		see: '/docs/reliability/accounting-contract/', match: 'acknowledge?ments?', flags: 'i',
	},
	{
		id: 'sink', term: 'Sink', group: 'records',
		short: 'A destination for committed records outside the cluster: PostgreSQL, JSON-lines files, Kafka or another RADIUS server.',
		more: 'Sinks are fed after the acknowledgement. While one is down, the records wait in the log on disk.',
		see: '/docs/reliability/accounting-contract/', match: 'sinks?', flags: 'i',
	},
	{
		id: 'exporter', term: 'Exporter', group: 'records',
		short: 'The part of every cluster member that writes committed records to the sinks.',
		see: '/docs/concepts/architecture/', match: 'exporters?', flags: 'i',
	},

	// the cluster
	{
		id: 'radius-server', term: 'RADIUS server (the process)', group: 'cluster',
		short: 'In radiusward, the process that holds the network sockets: it checks packets, decides logins, passes accounting to the cluster and answers after the commit.',
		more: 'You run two or more of them, and enter each in your devices.',
		see: '/docs/concepts/architecture/',
	},
	{
		id: 'cluster-member', term: 'Cluster member', group: 'cluster',
		short: 'One of the three processes that hold the replicated log and the state of every session.',
		see: '/docs/concepts/architecture/', match: 'cluster members?', flags: 'i',
	},
	{
		id: 'replicated-log', term: 'Replicated log', group: 'cluster',
		short: 'The ordered list of every command, kept alike by all cluster members; what the cluster knows is built from it.',
		see: '/docs/concepts/architecture/', match: 'replicated log', flags: 'i',
	},
	{
		id: 'leader', term: 'Leader', group: 'cluster',
		short: 'The cluster member that orders every command; the other two, the followers, replicate it.',
		more: 'When the leader fails, the remaining two elect a new one.',
		see: '/docs/reliability/failure-behaviour/', match: 'leader', flags: 'i',
	},
	{
		id: 'majority', term: 'Majority (quorum)', group: 'cluster',
		short: 'Two of the three cluster members: enough to commit a record.',
		more: 'Without a majority nothing is acknowledged until a member is back.',
		see: '/docs/reliability/failure-behaviour/', match: 'quorum|majority', flags: 'i',
	},
	{
		id: 'commit', term: 'Commit', group: 'cluster',
		short: 'A record is committed when it is in the replicated log and written to disk on a majority of the cluster. Only then is it acknowledged.',
		see: '/docs/reliability/accounting-contract/', match: 'committed', flags: 'i', except: '/community/',
	},
	{
		id: 'fsync', term: 'fsync', group: 'cluster',
		short: 'The call that makes the operating system write data from memory to the disk.',
		more: 'radiusward waits for it on a majority of the cluster before it acknowledges a record.',
		see: '/docs/reliability/accounting-contract/', match: 'fsync',
	},
	{
		id: 'raft', term: 'Raft', group: 'cluster',
		short: 'The consensus algorithm by which the cluster members agree on the order of the log and elect a leader.',
		more: 'radiusward uses it through Aeron Cluster.',
		see: '/docs/concepts/architecture/', match: 'Raft',
	},
];
