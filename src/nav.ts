// Copyright 2026 The radiusward Authors
// SPDX-License-Identifier: Apache-2.0

import { REPO, REPORTS } from './consts';

type Item = { slug: string; label: string } | { href: string; label: string };

/** The documentation navigation, in reading order; also gives the previous/next links. Items with href lead elsewhere.
 *  A group holds at least two pages: a group of one is a heading for a single line. Where a page sits here says nothing
 *  about its address, which stays as it is. */
export const DOCS_NAV: { label: string; items: Item[] }[] = [
	{
		label: 'Start',
		items: [
			{ slug: 'start/overview', label: 'What radiusward is' },
			{ slug: 'start/fit', label: 'Is it a fit?' },
			{ slug: 'start/quickstart', label: 'Quickstart: first accounting' },
			{ slug: 'start/first-authentication', label: 'First authentication' },
		],
	},
	{ label: 'Concepts', items: [{ slug: 'concepts/architecture', label: 'Architecture' }, { slug: 'concepts/glossary', label: 'Glossary' }] },
	{
		label: 'Reliability',
		items: [
			{ slug: 'reliability/accounting-contract', label: 'The accounting contract' },
			{ slug: 'reliability/failure-behaviour', label: 'Failure behaviour' },
			{ slug: 'reliability/evidence', label: 'Evidence: tests and benchmarks' },
		],
	},
	{
		label: 'Guides',
		items: [
			{ slug: 'authentication/choosing-a-method', label: 'Choosing a login method' },
			{ slug: 'guides/eap-tls-own-ca', label: 'EAP-TLS with your own CA' },
			{ slug: 'guides/active-directory', label: 'Logins with Active Directory' },
			{ slug: 'guides/radsec', label: 'RadSec: RADIUS over TLS' },
			{ slug: 'device-administration/tacacs', label: 'TACACS+ for switches and routers' },
			{ slug: 'guides/moving-from-another-server', label: 'Moving from another RADIUS server' },
		],
	},
	{
		label: 'Develop',
		items: [
			{ slug: 'develop/overview', label: 'Develop with radiusward' },
			{ slug: 'develop/testing', label: 'Test your NAS or application' },
			{ slug: 'develop/eap', label: 'Test EAP logins' },
			{ slug: 'develop/plugins', label: 'Plug in your own code' },
		],
	},
	{
		label: 'Deployment',
		items: [
			{ slug: 'deployment/docker', label: 'Docker' },
			{ slug: 'deployment/kubernetes', label: 'Kubernetes' },
		],
	},
	{
		label: 'Operate',
		items: [
			{ slug: 'operate/overview', label: 'Operating radiusward' },
			{ slug: 'operate/virtual-servers', label: 'Virtual servers' },
			{ slug: 'operate/configuration-database', label: 'Configuration database' },
			{ slug: 'operate/management-api', label: 'Management API' },
			{ slug: 'operate/console', label: 'Admin Console' },
			{ slug: 'security/overview', label: 'Security and limitations' },
		],
	},
	{
		label: 'Community',
		items: [
			{ slug: 'community/contributing', label: 'Contributing' },
			{ slug: 'community/roadmap', label: 'Roadmap' },
		],
	},
	{
		label: 'Reference',
		items: [
			{ href: `${REPO}/blob/main/docs/configuration.md`, label: 'Configuration ↗' },
			{ href: `${REPO}/blob/main/docs/operations/monitoring.md`, label: 'Metrics and alerts ↗' },
			{ href: `${REPO}/blob/main/SECURITY.md`, label: 'Security policy ↗' },
		],
	},
];

export const DOCS_ORDER = DOCS_NAV.flatMap((s) =>
	s.items.flatMap((i) => ('slug' in i ? [{ slug: i.slug, label: i.label, section: s.label }] : [])),
);

export type MenuLink = { label: string; href: string; desc: string };
/** `match`: the paths below which this menu is the current one; the longest match wins. */
export type Menu = { label: string; href: string; match: string[]; groups: { title: string; items: MenuLink[] }[] };

/** The menus of the header. Links to other sites start with https and are marked ↗. */
export const MENUS: Menu[] = [
	{
		label: 'Product',
		href: '/product/',
		match: ['/product/'],
		groups: [
			{
				title: 'What it does',
				items: [
					{ label: 'Logins', href: '/product/#logins', desc: 'Wi‑Fi, wired 802.1X and VPN, with the users you have' },
					{ label: 'Session records', href: '/product/#records', desc: 'Accounting confirmed only once it is safe' },
					{ label: 'TACACS+ device admin', href: '/product/tacacs/', desc: 'Logins and commands on switches, over TLS 1.3 or plain' },
					{ label: 'Admin Console', href: '/product/console/', desc: 'Why a login failed, who is online, what needs attention' },
					{ label: 'Java library', href: '/product/embedded/', desc: 'A real RADIUS server inside your JUnit tests' },
				],
			},
			{
				title: 'Understand',
				items: [
					{ label: 'Architecture', href: '/docs/concepts/architecture/', desc: 'RADIUS servers, a three-member cluster, export' },
					{ label: 'Where it runs', href: '/product/#deployment', desc: 'Docker, Kubernetes, systemd, Amazon ECS' },
					{ label: 'Is it a fit?', href: '/docs/start/fit/', desc: 'Where it fits, and where it does not' },
				],
			},
		],
	},
	{
		label: 'Solutions',
		href: '/solutions/',
		match: ['/solutions/'],
		groups: [
			{
				title: 'Use it for',
				items: [
					{ label: 'Wi‑Fi, wired and VPN', href: '/solutions/network-access/', desc: 'Certificates or passwords, and a VLAN by group' },
					{ label: 'Internet providers', href: '/solutions/internet-providers/', desc: 'Session records you can bill from' },
					{ label: 'Switches and routers', href: '/solutions/device-administration/', desc: 'Who logs in to them, and what they may run' },
					{ label: 'Tests of your product', href: '/solutions/product-tests/', desc: 'A real RADIUS server inside JUnit' },
				],
			},
		],
	},
	{
		label: 'Reliability',
		href: '/reliability/',
		match: ['/reliability/', '/docs/reliability/'],
		groups: [
			{
				title: 'When something fails',
				items: [
					{ label: 'The accounting contract', href: '/docs/reliability/accounting-contract/', desc: 'What a confirmation guarantees' },
					{ label: 'Failure behaviour', href: '/docs/reliability/failure-behaviour/', desc: 'What pauses, what continues, what recovers' },
					{ label: 'Evidence', href: '/docs/reliability/evidence/', desc: 'What the tests show, and what they do not' },
					{ label: 'Test reports ↗', href: `${REPORTS}/`, desc: 'Every nightly run and benchmark' },
				],
			},
		],
	},
	{
		label: 'Developers',
		href: '/docs/develop/overview/',
		match: ['/docs/develop/', '/docs/community/'],
		groups: [
			{
				title: 'Java',
				items: [
					{ label: 'Test your NAS or application', href: '/docs/develop/testing/', desc: 'A real RADIUS server inside your JUnit tests' },
					{ label: 'Test EAP logins', href: '/docs/develop/eap/', desc: 'Every EAP method from the device side' },
					{ label: 'Plug in your own code', href: '/docs/develop/plugins/', desc: 'Your user directory, your accounting store' },
				],
			},
			{
				title: 'Project',
				items: [
					{ label: 'Contributing', href: '/docs/community/contributing/', desc: 'Build it, test it, send a change' },
					{ label: 'Roadmap', href: '/docs/community/roadmap/', desc: 'What is done and what comes next' },
					{ label: 'GitHub ↗', href: REPO, desc: 'Code, issues and releases' },
				],
			},
		],
	},
	{
		label: 'Docs',
		href: '/docs/',
		match: ['/docs/'],
		groups: [
			{
				title: 'Start',
				items: [
					{ label: 'Quickstart', href: '/docs/start/quickstart/', desc: 'A cluster on your laptop in ten minutes' },
					{ label: 'First authentication', href: '/docs/start/first-authentication/', desc: 'Send a login, add a user' },
					{ label: 'Choosing a method', href: '/docs/authentication/choosing-a-method/', desc: 'Which login method fits your clients' },
					{ label: 'EAP-TLS with your own CA', href: '/docs/guides/eap-tls-own-ca/', desc: 'Certificates instead of passwords, step by step' },
					{ label: 'Active Directory', href: '/docs/guides/active-directory/', desc: 'Domain accounts for Wi‑Fi and VPN' },
					{ label: 'Moving from another server', href: '/docs/guides/moving-from-another-server/', desc: 'Your users, tables and NAS clients, one access point first' },
					{ label: 'RadSec', href: '/docs/guides/radsec/', desc: 'RADIUS over TLS between your NAS and the servers' },
				],
			},
			{
				title: 'Run it',
				items: [
					{ label: 'Docker', href: '/docs/deployment/docker/', desc: 'The image and the Compose stack' },
					{ label: 'Kubernetes', href: '/docs/deployment/kubernetes/', desc: 'The Helm chart' },
					{ label: 'Operating radiusward', href: '/docs/operate/overview/', desc: 'Signals, recovery, upgrades' },
					{ label: 'Admin Console', href: '/docs/operate/console/', desc: 'The web interface and how to connect it' },
					{ label: 'Security', href: '/docs/security/overview/', desc: 'Defaults, hardening, limits' },
				],
			},
		],
	},
];

/** The link lists of the footer. */
export const FOOTER: { title: string; links: [string, string][] }[] = [
	{ title: 'Product', links: [['Overview', '/product/'], ['Architecture', '/docs/concepts/architecture/'], ['TACACS+', '/product/tacacs/'], ['Admin Console', '/product/console/'], ['Java library', '/product/embedded/'], ['Is it a fit?', '/docs/start/fit/']] },
	{ title: 'Solutions', links: [['Overview', '/solutions/'], ['Wi‑Fi, wired and VPN', '/solutions/network-access/'], ['Internet providers', '/solutions/internet-providers/'], ['Switches and routers', '/solutions/device-administration/'], ['Tests of your product', '/solutions/product-tests/']] },
	{ title: 'Learn', links: [['Docs', '/docs/'], ['Quickstart', '/docs/start/quickstart/'], ['Develop with it', '/docs/develop/overview/'], ['Security', '/docs/security/overview/']] },
	{ title: 'Reliability', links: [['When something fails', '/reliability/'], ['Accounting contract', '/docs/reliability/accounting-contract/'], ['Failure behaviour', '/docs/reliability/failure-behaviour/'], ['Test reports ↗', `${REPORTS}/`]] },
	{ title: 'Project', links: [['GitHub ↗', REPO], ['Releases ↗', `${REPO}/releases`], ['Roadmap', '/docs/community/roadmap/'], ['Contributing', '/docs/community/contributing/']] },
];
