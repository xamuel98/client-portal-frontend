import { Button, Dropdown } from '@heroui/react';
import { Icon } from '@shopify/polaris';
import { GlobeIcon, ChevronDownIcon } from '@shopify/polaris-icons';
import { useLocation, useNavigate } from 'react-router-dom';
import { buildRegisterPath, getLocaleFromPathname } from '@shared/lib/auth-routes';

type RegionOption = {
    label: string;
    locale: string;
};

type RegionGroup = {
    id: string;
    title: string;
    options: RegionOption[];
};

const REGION_GROUPS: RegionGroup[] = [
    {
        id: 'americas',
        title: 'Americas',
        options: [
            { label: 'Latinoamerica (Espanol)', locale: 'es-mx' },
            { label: 'Brasil (Portugues)', locale: 'pt-br' },
            { label: 'United States (English)', locale: 'en-us' },
        ],
    },
    {
        id: 'europe',
        title: 'Europe',
        options: [
            { label: 'Deutschland (Deutsch)', locale: 'de-de' },
            { label: 'Espana (Espanol)', locale: 'es-es' },
            { label: 'France (Francais)', locale: 'fr-fr' },
            { label: 'Italia (italiano)', locale: 'it-it' },
            { label: 'United Kingdom (English)', locale: 'en-gb' },
        ],
    },
    {
        id: 'asia-pacific',
        title: 'Asia Pacific',
        options: [
            { label: '简体中文', locale: 'zh-cn' },
            { label: '繁體中文', locale: 'zh-tw' },
            { label: 'India (English)', locale: 'en-in' },
            { label: '日本 (日本語)', locale: 'ja-jp' },
            { label: '한국어', locale: 'ko-kr' },
        ],
    },
];

const RegisterFormHeader = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const currentLocale = getLocaleFromPathname(location.pathname);

    const handleLocaleSelect = (locale: string) => {
        navigate(buildRegisterPath('createnew', locale));
    };

    return (
        <header className="register-region-header">
            <h1 className="register-region-header__brand">Brand</h1>
            <Dropdown>
                <Dropdown.Trigger>
                    <Button
                        aria-label="Change region"
                        variant="ghost"
                        className="register-region-trigger"
                    >
                        <Icon source={GlobeIcon} tone="base" />
                        Change region
                        <Icon source={ChevronDownIcon} tone="base" />
                    </Button>
                </Dropdown.Trigger>
                <Dropdown.Popover>
                    <div className="register-region-menu" role="menu" aria-label="Change region">
                        <h2 className="register-region-menu__title">Change region</h2>
                        <p className="register-region-menu__description">
                            Selecting a different region will change the language and content of
                            the experience.
                        </p>
                        <div className="register-region-menu__grid">
                            {REGION_GROUPS.map((group) => (
                                <section key={group.id} className="register-region-menu__column">
                                    <h3 className="register-region-menu__heading">{group.title}</h3>
                                    <div className="register-region-menu__options">
                                        {group.options.map((option) => (
                                            <button
                                                key={option.locale}
                                                type="button"
                                                onClick={() => handleLocaleSelect(option.locale)}
                                                className={`register-region-menu__option${currentLocale === option.locale ? ' is-active' : ''}`}
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                </section>
                            ))}
                        </div>
                    </div>
                </Dropdown.Popover>
            </Dropdown>
        </header>
    );
};

export default RegisterFormHeader;
