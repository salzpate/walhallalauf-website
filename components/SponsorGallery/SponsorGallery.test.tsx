import { render, screen } from '@testing-library/react';
import SponsorGallery from './SponsorGallery';

describe('SponsorGallery', () => {
  const mockGroups = [
    {
      id: 'group1',
      name: 'Hauptsponsoren',
      items: [
        { id: '1', name: 'Sponsor 1', link: 'https://sponsor1.com', imageUrl: '/sponsor1.jpg' },
        { id: '2', name: 'Sponsor 2', link: 'https://sponsor2.com', imageUrl: '/sponsor2.jpg' },
      ],
    },
  ];

  it('rendert alle Sponsoren', () => {
    render(<SponsorGallery groups={mockGroups} />);

    expect(screen.getByAltText('Sponsor 1')).toBeInTheDocument();
    expect(screen.getByAltText('Sponsor 2')).toBeInTheDocument();
  });

  it('rendert Gruppen-Headline', () => {
    render(<SponsorGallery groups={mockGroups} />);

    expect(screen.getByText('Hauptsponsoren')).toBeInTheDocument();
  });

  it('rendert Sponsor-Bilder mit korrekten URLs', () => {
    render(<SponsorGallery groups={mockGroups} />);

    expect(screen.getByAltText('Sponsor 1')).toHaveAttribute('src', '/sponsor1.jpg');
    expect(screen.getByAltText('Sponsor 2')).toHaveAttribute('src', '/sponsor2.jpg');
  });

  it('rendert keine Links um Sponsor-Bilder', () => {
    render(<SponsorGallery groups={mockGroups} />);

    expect(screen.queryAllByRole('link')).toHaveLength(0);
  });

  it('hat korrekte ID', () => {
    const { container } = render(<SponsorGallery id="sponsoren" groups={mockGroups} />);

    expect(container.querySelector('#sponsoren')).toBeInTheDocument();
  });

  it('rendert nichts wenn keine Gruppen vorhanden sind', () => {
    const { container } = render(<SponsorGallery groups={[]} />);
    const div = container.firstChild;
    expect(div).toBeEmptyDOMElement();
  });
});
