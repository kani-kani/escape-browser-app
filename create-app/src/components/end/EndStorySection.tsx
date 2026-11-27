import React from 'react';
import { END_UI_TEXT } from '../../const/end/endUi';
import { TRUE_END_STORY_PARAGRAPHS } from '../../const/end/explanations';

export const EndStorySection: React.FC = () => {
  return (
    <section className="end-story-box">
      <h3>{END_UI_TEXT.storySection.heading}</h3>
      <div className="story-paragraphs">
        {TRUE_END_STORY_PARAGRAPHS.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
};