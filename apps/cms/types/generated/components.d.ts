import type { Schema, Struct } from '@strapi/strapi';

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    displayName: 'Hero';
    icon: 'crown';
  };
  attributes: {
    actions: Schema.Attribute.Component<'shared.button', true>;
    title: Schema.Attribute.Text;
  };
}

export interface SectionsHighlights extends Struct.ComponentSchema {
  collectionName: 'components_sections_highlights';
  info: {
    displayName: 'Highlights';
    icon: 'command';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.card', true>;
    eyebrow: Schema.Attribute.String;
    title: Schema.Attribute.Blocks;
  };
}

export interface SectionsIntroVideo extends Struct.ComponentSchema {
  collectionName: 'components_sections_intro_videos';
  info: {
    displayName: 'IntroVideo';
    icon: 'television';
  };
  attributes: {
    title: Schema.Attribute.Blocks;
    video: Schema.Attribute.Component<'shared.video', false>;
  };
}

export interface SharedButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_buttons';
  info: {
    displayName: 'Button';
    icon: 'bold';
  };
  attributes: {
    label: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface SharedCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_cards';
  info: {
    displayName: 'Card';
    icon: 'crop';
  };
  attributes: {
    action: Schema.Attribute.Component<'shared.button', false>;
    description: Schema.Attribute.Blocks;
    media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    title: Schema.Attribute.Text;
  };
}

export interface SharedVideo extends Struct.ComponentSchema {
  collectionName: 'components_shared_videos';
  info: {
    displayName: 'Video';
    icon: 'television';
  };
  attributes: {
    poster: Schema.Attribute.Media<'images' | 'files'>;
    video: Schema.Attribute.Media<'files' | 'videos'>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'sections.hero': SectionsHero;
      'sections.highlights': SectionsHighlights;
      'sections.intro-video': SectionsIntroVideo;
      'shared.button': SharedButton;
      'shared.card': SharedCard;
      'shared.video': SharedVideo;
    }
  }
}
