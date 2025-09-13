<?php
/**
 * Theme setup for Vamkor Digital block theme.
 */

if (!function_exists('vamkor_setup')) {
    function vamkor_setup() {
        // Core block styles & supports
        add_theme_support('title-tag');
        add_theme_support('wp-block-styles');
        add_theme_support('responsive-embeds');
        add_theme_support('editor-styles');

        // Add support for featured images in posts and pages
        add_theme_support('post-thumbnails');

        // Register custom pattern category
        if (function_exists('register_block_pattern_category')) {
            register_block_pattern_category(
                'vamkor',
                array('label' => __('Vamkor', 'vamkor'))
            );
        }
    }
}
add_action('after_setup_theme', 'vamkor_setup');

