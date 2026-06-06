import React from 'react';

const NoPreviewTV = () => {
    return (
        <div className="npv-main_wrapper" aria-hidden="true">
            <div className="npv-main">
                <div className="npv-antenna">
                    <div className="npv-antenna_shadow" />
                    <div className="npv-a1" />
                    <div className="npv-a1d" />
                    <div className="npv-a2" />
                    <div className="npv-a2d" />
                </div>

                <div className="npv-tv">
                    <div className="npv-display_div">
                        <div className="npv-screen_out">
                            <div className="npv-screen_out1">
                                <div className="npv-screen">
                                    <span className="npv-notfound_text">NO PREVIEW</span>
                                </div>
                                <div className="npv-screenM">
                                    <span className="npv-notfound_text">NO PREVIEW</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="npv-lines">
                        <div className="npv-line1" />
                        <div className="npv-line2" />
                        <div className="npv-line3" />
                    </div>

                    <div className="npv-buttons_div">
                        <div className="npv-b1">
                            <div />
                        </div>
                        <div className="npv-b2" />
                        <div className="npv-speakers">
                            <div className="npv-g1">
                                <div className="npv-g11" />
                                <div className="npv-g12" />
                                <div className="npv-g13" />
                            </div>
                            <div className="npv-g" />
                            <div className="npv-g" />
                        </div>
                    </div>
                </div>

                <div className="npv-bottom">
                    <div className="npv-base1" />
                    <div className="npv-base2" />
                    <div className="npv-base3" />
                </div>
            </div>
        </div>
    );
};

export default NoPreviewTV;
