import type { IconName, NamespacedIconName } from '@astryxdesign/core/Icon';
import { type ReactNode, createElement } from 'react';
import { createLucideIcon, type LucideIcon } from 'lucide-react';
import ArrowDownIcon from 'lucide-react/icons/arrow-down';
import ArrowUpIcon from 'lucide-react/icons/arrow-up';
import ArrowUpDownIcon from 'lucide-react/icons/arrow-up-down';
import CalendarIcon from 'lucide-react/icons/calendar';
import CheckIcon from 'lucide-react/icons/check';
import CheckCheckIcon from 'lucide-react/icons/check-check';
import ChevronDownIcon from 'lucide-react/icons/chevron-down';
import ChevronLeftIcon from 'lucide-react/icons/chevron-left';
import ChevronRightIcon from 'lucide-react/icons/chevron-right';
import ChevronsLeftIcon from 'lucide-react/icons/chevrons-left';
import ChevronsRightIcon from 'lucide-react/icons/chevrons-right';
import CircleCheckIcon from 'lucide-react/icons/circle-check';
import CircleXIcon from 'lucide-react/icons/circle-x';
import ClockIcon from 'lucide-react/icons/clock';
import Columns3Icon from 'lucide-react/icons/columns-3';
import CopyIcon from 'lucide-react/icons/copy';
import EllipsisIcon from 'lucide-react/icons/ellipsis';
import ExternalLinkIcon from 'lucide-react/icons/external-link';
import EyeOffIcon from 'lucide-react/icons/eye-off';
import FunnelIcon from 'lucide-react/icons/funnel';
import GripVerticalIcon from 'lucide-react/icons/grip-vertical';
import InfoIcon from 'lucide-react/icons/info';
import MenuIcon from 'lucide-react/icons/menu';
import MicIcon from 'lucide-react/icons/mic';
import SearchIcon from 'lucide-react/icons/search';
import SquareIcon from 'lucide-react/icons/square';
import TriangleAlertIcon from 'lucide-react/icons/triangle-alert';
import UploadIcon from 'lucide-react/icons/upload';
import WrenchIcon from 'lucide-react/icons/wrench';
import XIcon from 'lucide-react/icons/x';

// DogLog Studio's favicon scaled into Lucide's 24 × 24 canvas, with its squircle as an outline
const DogLogStudioIcon = createLucideIcon({
	name: 'doglog-studio',
	size: 24,
	node: [
		['rect', { x: 1.6875, y: 1.6875, width: 20.625, height: 20.625, rx: 4.125, strokeWidth: 1.375, key: 'frame' }],
		['path', { d: 'M17.5 1V4.4375M17.5 8.5625V23', strokeWidth: 1.375, strokeLinecap: 'butt', key: 'playhead' }],
		[
			'path',
			{
				d: 'M1 17.5H12A2.75 2.75 0 0 0 12 12H9.25A2.75 2.75 0 0 1 9.25 6.5H15.4375',
				strokeWidth: 2.75,
				strokeLinecap: 'butt',
				key: 'trace',
			},
		],
		['circle', { cx: 17.5, cy: 6.5, r: 2.0625, strokeWidth: 1.375, key: 'cursor' }],
	],
});

const icon = (Icon: LucideIcon) => createElement(Icon, { size: '1em', 'aria-hidden': true });

/** Lucide artwork for Astryx's semantic icons, plus Team 581 product marks */
export const team581Icons = {
	close: icon(XIcon),
	chevronDown: icon(ChevronDownIcon),
	chevronLeft: icon(ChevronLeftIcon),
	chevronRight: icon(ChevronRightIcon),
	chevronsLeft: icon(ChevronsLeftIcon),
	chevronsRight: icon(ChevronsRightIcon),
	check: icon(CheckIcon),
	success: icon(CircleCheckIcon),
	error: icon(CircleXIcon),
	warning: icon(TriangleAlertIcon),
	info: icon(InfoIcon),
	calendar: icon(CalendarIcon),
	clock: icon(ClockIcon),
	externalLink: icon(ExternalLinkIcon),
	menu: icon(MenuIcon),
	moreHorizontal: icon(EllipsisIcon),
	search: icon(SearchIcon),
	upload: icon(UploadIcon),
	arrowUp: icon(ArrowUpIcon),
	arrowDown: icon(ArrowDownIcon),
	arrowsUpDown: icon(ArrowUpDownIcon),
	funnel: icon(FunnelIcon),
	eyeSlash: icon(EyeOffIcon),
	viewColumns: icon(Columns3Icon),
	copy: icon(CopyIcon),
	checkDouble: icon(CheckCheckIcon),
	wrench: icon(WrenchIcon),
	stop: icon(SquareIcon),
	microphone: icon(MicIcon),
	drag: icon(GripVerticalIcon),
	'team581:doglog-studio': icon(DogLogStudioIcon),
} satisfies Record<IconName | NamespacedIconName, ReactNode>;
