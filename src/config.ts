import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "studio orionn",
	subtitle: "ゲーム開発・ガジェット・サブスク・旅",
	lang: "ja",
	themeColor: {
		hue: 240,
		fixed: false,
	},
	banner: {
		enable: false,
		src: "assets/images/demo-banner.png",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 2,
	},
	favicon: [],
};

export const navBarConfig: NavBarConfig = {
	links: [
		{
			name: "開発",
			url: "/programming/",
		},
		{
			name: "ガジェット",
			url: "/gadget/",
		},
		{
			name: "サブスク",
			url: "/subscription/",
		},
		{
			name: "トラベル",
			url: "/travel/",
		},
		LinkPreset.Archive,
		LinkPreset.About,
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/profile-avatar.png",
	avatarLight: "assets/images/profile-avatar-light.png",
	avatarDark: "assets/images/profile-avatar.png",
	name: "orionn",
	bio: "IT系の仕事をしながら、AIを使って開発活動中。空き時間はすべて趣味のゲーム開発に使っています。福岡県内でゲーム開発関連の仕事への転職を目指しています。",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/orionn12",
		},
		{
			name: "X (Twitter)",
			icon: "fa6-brands:x-twitter",
			url: "https://x.com/tgjL72cBvHHoRcw",
		},
		{
			name: "Zenn",
			icon: "simple-icons:zenn",
			url: "https://zenn.dev/orionn",
		},
		{
			name: "YouTube",
			icon: "fa6-brands:youtube",
			url: "https://www.youtube.com/@orionn3832",
		},
		{
			name: "TikTok",
			icon: "fa6-brands:tiktok",
			url: "https://www.tiktok.com/@orionn20",
		},
		{
			name: "Instagram",
			icon: "fa6-brands:instagram",
			url: "https://www.instagram.com/orionn1415w/",
		},
		{
			name: "Reddit",
			icon: "fa6-brands:reddit-alien",
			url: "https://www.reddit.com/user/studio-orionn/",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};
